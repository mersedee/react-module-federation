import React, { Suspense } from "react";

const RemoteButton = React.lazy(() => import("remote/Button"));

export default function App() {
    return (
        <div className="p-6 space-y-4">
            <h1 className="text-2xl font-bold">Host App</h1>
            <Suspense fallback={<div>Loading remote…</div>}>
                <RemoteButton />
            </Suspense>
        </div>
    );
}
