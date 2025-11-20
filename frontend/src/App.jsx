import React from "react";
import ShortenForm from "./components/ShortenForm";
import UrlList from "./components/UrlList";


export default function App() {
return (
<div className="p-6 max-w-2xl mx-auto">
<h1 className="text-3xl font-bold mb-4 text-center">URL Shortener</h1>
<ShortenForm />
<UrlList />
</div>
);
}