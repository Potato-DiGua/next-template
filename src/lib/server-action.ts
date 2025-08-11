import { formatError } from "./utils/error";

export interface ActionState<T> {
  code: number;
  msg?: string;
  data?: T | undefined;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ServerAction<State extends ActionState<any>, Payload> = (
  state: Awaited<State>,
  payload: Payload
) => State | Promise<State>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function safeAction<State extends ActionState<any>, Payload>(
  action: ServerAction<State, Payload>
) {
  const newAction: ServerAction<State, Payload> = async (prev, payload) => {
    try {
      return await action(prev, payload);
    } catch (error) {
      console.error(error);
      const msg = formatError(error) || "服务器异常，请稍后重试";
      return {
        code: 500,
        msg,
      } as State;
    }
  };

  return newAction;
}

export const actionStateBuilder = {
  success<T>(data: T, code: number = 0, msg: string = ""): ActionState<T> {
    return {
      code,
      msg,
      data,
    };
  },
  error<T = undefined>(
    msg: string,
    code: number = 500,
    data?: T
  ): ActionState<T> {
    return {
      msg,
      code,
      data,
    };
  },
};
