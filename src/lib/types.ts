import type { ReactNode } from "react";

export type Children = {
	children: ReactNode;
};

export type ClassName = {
	className?: string;
};

export type ResultError<TError> = {
	ok: false;
	error: TError;
};

export type ResultData<TData> = {
	ok: true;
	data: TData;
};

export type Result<TData, TError> = ResultData<TData> | ResultError<TError>;

export type GetResultError<T extends Result<any, any>> = Exclude<
	T,
	ResultData<any>
>["error"];
