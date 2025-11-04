type Success<T> = {
  data: T;
  error: null;
  success: true;
};

type Failure<E> = {
  data: null;
  error: E;
  success: false;
};

type Result<T, E = Error> = Success<T> | Failure<E>;

export async function tryCatch<T, E = Error>(
  promise: Promise<T>
): Promise<Result<T, E>> {
  try {
    const data = await promise;
    return { data, error: null, success: true };
  } catch (error) {
    return { data: null, error: error as E, success: false };
  }
}

export function tryCatchSync<T, E = Error>(fn: () => T): Result<T, E> {
  try {
    const data = fn();
    return { data, error: null, success: true };
  } catch (error) {
    return { data: null, error: error as E, success: false };
  }
}

export function isSuccess<T, E>(result: Result<T, E>): result is Success<T> {
  return result.success;
}

export function isFailure<T, E>(result: Result<T, E>): result is Failure<E> {
  return !result.success;
}
