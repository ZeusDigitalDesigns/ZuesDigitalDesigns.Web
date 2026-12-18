<svelte:options customElement="zdd-chat" />

<script lang="ts">
  type ChatMode = "scoper" | "docs";
  type ChatMessage = {
    role: "user" | "assistant";
    content: string;
  };
  type StreamEvent = {
    token?: string;
    done?: boolean;
    error?: string;
  };

  let {
    mode = "docs",
    floating = "false"
  }: {
    mode?: ChatMode;
    floating?: string;
  } = $props();
  let open = $state(false);
  let input = $state("");
  let loading = $state(false);
  let messages = $state<ChatMessage[]>([]);
  let hostElement: HTMLDivElement;
  let messagesElement = $state<HTMLDivElement>();

  $effect(() => {
    open = floating !== "true";
  });

  $effect(() => {
    messages.forEach((message) => message.content);
    if (messagesElement) {
      messagesElement.scrollTop = messagesElement.scrollHeight;
    }
  });

  async function sendMessage(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    // Keep chat state bounded to the most recent turns and one live reply.
    input = "";
    loading = true;
    const userMessage: ChatMessage = { role: "user", content: text };
    const history = [...messages, userMessage].slice(-14);
    messages = [
      ...history,
      { role: "assistant", content: "" }
    ];
    const replyIndex = messages.length - 1;

    try {
      const token = document.querySelector<HTMLMetaElement>(
        'meta[name="request-verification-token"]'
      )?.content;
      if (!token) throw new Error("missing request token");

      const response = await fetch("/api/chat/stream", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": token
        },
        body: JSON.stringify({ mode, messages: history })
      });
      if (response.status === 429) {
        throw new Error("Too many requests — please wait a minute and try again.");
      }
      if (!response.ok || !response.body) {
        throw new Error("chat request failed");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let receivedDone = false;

      const processEvent = (eventText: string): void => {
        const data = eventText
          .split("\n")
          .filter((line) => line.startsWith("data:"))
          .map((line) => line.slice(5).trimStart())
          .join("\n");
        if (!data) return;

        const eventData = JSON.parse(data) as StreamEvent;
        if (eventData.error) throw new Error(eventData.error);
        if (eventData.token) {
          messages[replyIndex].content += eventData.token;
        }
        if (eventData.done) receivedDone = true;
      };

      while (!receivedDone) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        buffer = buffer.replaceAll("\r\n", "\n");

        let boundary = buffer.indexOf("\n\n");
        while (boundary >= 0) {
          processEvent(buffer.slice(0, boundary));
          buffer = buffer.slice(boundary + 2);
          if (receivedDone) break;
          boundary = buffer.indexOf("\n\n");
        }

        if (done) break;
      }

      if (buffer.trim()) processEvent(buffer);
      if (!receivedDone) throw new Error("chat stream ended early");

      const reply = messages[replyIndex].content;
      if (mode === "scoper" && reply.includes("### Project Brief")) {
        hostElement.dispatchEvent(
          new CustomEvent("zdd-brief-ready", {
            detail: { brief: reply },
            bubbles: true,
            composed: true
          })
        );
      }
    } catch (err) {
      const custom =
        err instanceof Error &&
        (err.message.startsWith("Chat is busy") ||
          err.message.startsWith("Too many requests"))
          ? err.message
          : null;
      messages[replyIndex].content =
        custom ??
        "Chat is temporarily unavailable. Please try again or use the Contact form.";
    } finally {
      loading = false;
    }
  }
</script>

<div
  bind:this={hostElement}
  class="wrap"
  class:floating={floating === "true"}
>
  {#if floating === "true" && !open}
    <button
      class="fab"
      type="button"
      aria-expanded="false"
      onclick={() => (open = true)}
    >
      Ask Docs
    </button>
  {:else}
    <section
      class="panel"
      aria-label={mode === "scoper"
        ? "Project scoper"
        : "Docs and SOP concierge"}
    >
      <header class="head">
        <strong>
          {mode === "scoper" ? "Project Scoper" : "Docs & SOP Concierge"}
        </strong>
        {#if floating === "true"}
          <button
            class="close"
            type="button"
            aria-label="Close chat"
            onclick={() => (open = false)}
          >
            &times;
          </button>
        {/if}
      </header>
      <div
        bind:this={messagesElement}
        class="body"
        aria-live="polite"
        aria-relevant="additions text"
      >
        {#if messages.length === 0}
          <p class="welcome">
            {mode === "scoper"
              ? "Tell me about the project you have in mind."
              : "Ask about the documentation samples and SOPs."}
          </p>
        {/if}
        {#each messages as message}
          <p class="msg" class:user={message.role === "user"}>
            {message.content || "Thinking…"}
          </p>
        {/each}
      </div>
      <form class="foot" onsubmit={sendMessage}>
        <label class="visually-hidden" for="chat-input">
          {mode === "scoper"
            ? "Describe your project"
            : "Ask about documentation"}
        </label>
        <input
          id="chat-input"
          bind:value={input}
          maxlength="2000"
          placeholder={mode === "scoper"
            ? "Describe your project…"
            : "Ask about SOPs or docs…"}
          autocomplete="off"
          disabled={loading}
        />
        <button class="send" type="submit" disabled={loading || !input.trim()}>
          {loading ? "…" : "Send"}
        </button>
      </form>
      <p class="notice">
        Public AI assistant — avoid sharing passwords, API keys, or confidential data.
      </p>
    </section>
  {/if}
</div>

<style>
  :host {
    color: var(--text-main, #f4f7f6);
    display: block;
    font-family: Arial, sans-serif;
  }

  .wrap {
    width: 100%;
  }

  .wrap.floating {
    position: fixed;
    right: 1.25rem;
    bottom: 1.25rem;
    z-index: 9999;
    width: max-content;
  }

  .fab,
  .send {
    background: var(--burnt-orange, #dd7011);
    border: 1px solid var(--burnt-orange, #dd7011);
    border-radius: 999px;
    color: #fff;
    cursor: pointer;
    font: inherit;
    font-weight: 700;
    padding: 0.7rem 1rem;
  }

  .fab:hover,
  .send:hover:not(:disabled) {
    background: var(--burnt-orange-hover, #c98509);
  }

  .panel {
    background: var(--navy-surface, #14202e);
    border: 1px solid var(--electric-blue, #13a0ea);
    border-radius: 0.65rem;
    box-shadow: 0 1rem 2.25rem rgb(0 0 0 / 45%);
    display: flex;
    flex-direction: column;
    min-height: 24rem;
    overflow: hidden;
    width: 100%;
  }

  .floating .panel {
    height: min(32rem, calc(100dvh - 2.5rem));
    width: min(23rem, calc(100vw - 2.5rem));
  }

  .head {
    align-items: center;
    background: var(--navy-bg, #0b131c);
    border-bottom: 1px solid var(--electric-blue, #13a0ea);
    color: var(--cyan-bright, #38b6ff);
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 1rem;
  }

  .close {
    background: transparent;
    border: 0;
    color: var(--text-main, #f4f7f6);
    cursor: pointer;
    font-size: 1.5rem;
    line-height: 1;
  }

  .body {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.65rem;
    max-height: 27rem;
    min-height: 12rem;
    overflow-y: auto;
    padding: 1rem;
  }

  .welcome,
  .msg {
    border-radius: 0.6rem;
    line-height: 1.45;
    margin: 0;
    overflow-wrap: anywhere;
    padding: 0.6rem 0.75rem;
    white-space: pre-wrap;
  }

  .welcome,
  .msg:not(.user) {
    align-self: flex-start;
    background: var(--navy-bg, #0b131c);
    border: 1px solid rgb(19 160 234 / 30%);
    color: var(--text-main, #f4f7f6);
  }

  .msg.user {
    align-self: flex-end;
    background: var(--burnt-orange, #dd7011);
    color: #fff;
  }

  .foot {
    background: var(--navy-bg, #0b131c);
    border-top: 1px solid rgb(19 160 234 / 30%);
    display: flex;
    gap: 0.5rem;
    padding: 0.75rem;
  }

  .foot input {
    background: var(--navy-surface, #14202e);
    border: 1px solid var(--electric-blue, #13a0ea);
    border-radius: 0.35rem;
    color: var(--text-main, #f4f7f6);
    flex: 1;
    font: inherit;
    min-width: 0;
    padding: 0.55rem 0.65rem;
  }

  .foot input:focus-visible,
  button:focus-visible {
    outline: 3px solid var(--cyan-bright, #38b6ff);
    outline-offset: 2px;
  }

  .send {
    border-radius: 0.35rem;
    padding: 0.55rem 0.8rem;
  }

  .send:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  .notice {
    background: var(--navy-bg, #0b131c);
    color: #9eb3c8;
    font-size: 0.72rem;
    line-height: 1.3;
    margin: 0;
    padding: 0 0.75rem 0.6rem;
  }

  .visually-hidden {
    clip: rect(0, 0, 0, 0);
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    white-space: nowrap;
    width: 1px;
  }

  @media (max-width: 575px) {
    .wrap.floating {
      bottom: 0.75rem;
      right: 0.75rem;
    }

    .floating .panel {
      height: min(32rem, calc(100dvh - 1.5rem));
      width: calc(100vw - 1.5rem);
    }
  }
</style>