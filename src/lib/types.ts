import type { ReactNode } from "react";

export type Children = {
	children: ReactNode;
};

export type ClassName = {
	className?: string;
};

export type ResultError<TError extends any> = {
	ok: false;
	error: TError;
};

export type ResultData<TData extends any> = {
	ok: true;
	data: TData;
};

export type Result<TData extends any, TError extends any> =
	| ResultData<TData>
	| ResultError<TError>;

export type GetResultError<T extends Result<any, any>> = Exclude<
	T,
	ResultData<any>
>["error"];
