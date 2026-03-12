"use client";

import { QueryClient, QueryClientProvider, QueryCache, MutationCache } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";

type Props = React.PropsWithChildren;

const STALE_TIME_MS = 1000 * 60 * 5 // 5분

export default function QueryProvider({ children }: Props) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                queryCache: new QueryCache({
                    onError: (error: any) => {
                        if (error.name === 'SessionExpiredError') {
                            if (typeof window !== 'undefined') {
                                window.location.href = '/login';
                            }
                        }
                    },
                }),
                mutationCache: new MutationCache({
                    onError: (error: any) => {
                        if (error.name === 'SessionExpiredError') {
                            if (typeof window !== 'undefined') {
                                window.location.href = '/login';
                            }
                        }
                    },
                }),
                defaultOptions: {
                    queries: {
                        staleTime: STALE_TIME_MS,
                        retry: 1,
                        refetchOnWindowFocus: false,
                    },
                },
            })
    );

    return (
        <QueryClientProvider client={queryClient}>
            {children}
            {process.env.NODE_ENV === "development" && (
                <ReactQueryDevtools initialIsOpen={false} />
            )}
        </QueryClientProvider>
    );
}
