// node_modules/@webstudio-is/content-engine/lib/byte-stream.js
var encoder = new TextEncoder();
var encodeUtf8 = (value) => encoder.encode(value);
var ByteLimitExceededError = class extends Error {
  constructor() {
    super("Byte stream exceeds the configured limit");
    this.name = "ByteLimitExceededError";
  }
};
var concatenateChunks = (chunks, length) => {
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
};
var toByteChunks = (source) => {
  if (typeof source === "string") {
    return {
      async *[Symbol.asyncIterator]() {
        yield encodeUtf8(source);
      }
    };
  }
  if (source instanceof Uint8Array) {
    return {
      async *[Symbol.asyncIterator]() {
        yield source;
      }
    };
  }
  return source;
};
var readableStreamToAsyncIterable = (stream) => ({
  async *[Symbol.asyncIterator]() {
    const reader = stream.getReader();
    let completed = false;
    try {
      for (; ; ) {
        const result = await reader.read();
        if (result.done) {
          completed = true;
          return;
        }
        yield result.value;
      }
    } finally {
      if (completed === false) {
        reader.cancel().catch(() => {
        });
      }
      reader.releaseLock();
    }
  }
});
var readBytePrefix = async (source, maximumBytes) => {
  const chunks = [];
  let length = 0;
  for await (const chunk of toByteChunks(source)) {
    const remaining = maximumBytes - length;
    if (remaining <= 0) {
      break;
    }
    const retained = chunk.subarray(0, remaining);
    chunks.push(retained);
    length += retained.byteLength;
    if (length === maximumBytes) {
      break;
    }
  }
  return concatenateChunks(chunks, length);
};
var readBoundedBytes = async (source, maximumBytes, limitError = new ByteLimitExceededError()) => {
  const bytes = await readBytePrefix(source, maximumBytes + 1);
  if (bytes.byteLength > maximumBytes) {
    throw limitError;
  }
  return bytes;
};

export {
  readableStreamToAsyncIterable,
  readBoundedBytes
};
//# sourceMappingURL=chunk-6G433XVO.js.map
