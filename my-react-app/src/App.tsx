import './App.css'
import {Suspense, lazy} from "react";

export function App() {
    return (
        <>
            <h1>Vite + React</h1>
            <Suspense fallback={<Loading/>}>
                <Contact/>
            </Suspense>
        </>
    )
}

const Loading = () => {
    return (
        <div>
            Loading...
        </div>
    )
}

const Contact = lazy(() => {
    return new Promise(resolve => {
        setTimeout(() => resolve(import('./Counter') as never), 3000);
    });
});


// const Contact = lazy(() =>
//     new Promise<{ default: typeof import('./Counter').default }>
//     (resolve =>
//         setTimeout(() => resolve(import('./Counter')), 3000)
//     )
// );

