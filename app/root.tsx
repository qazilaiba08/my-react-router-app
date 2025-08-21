import {
  Links,
  Meta,
  Outlet,
  Scripts,
} from "@remix-run/react";
import './app.css';

export default function App() {
  return (
    <html>
      <head>
        <link
          rel="icon"
          href="data:image/x-icon;base64,AA"
          type="image/x-icon"
        />
        <Meta />
        <Links />
      </head>
      <body className="bg-gray-900 text-gray-300">
        <h1 className="font-bold ">Remix.js</h1>
        <Outlet />

        <Scripts />
      </body>
    </html>
  );
}

