// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function formatError(error: any): string {
  if (error == null) {
    return "";
  }

  if (typeof error === "string") {
    return error;
  }
  if (error instanceof Error) {
    const msgList = [];
    let curError: unknown = error;
    while (curError instanceof Error) {
      msgList.push(curError.message);
      curError = curError.cause;
    }
    if (msgList.length > 0) {
      return `Error: ${msgList.join("  -->  ")}`;
    }
  }

  if (typeof error === "object") {
    try {
      return JSON.stringify(error);
    } catch (error) {
      console.error("formatError序列化失败", error);
      return "";
    }
  }

  return "";
}
