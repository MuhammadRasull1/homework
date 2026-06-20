import React from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

// Импорты макетов (Layouts)
import Rootlayout from "./layouts/Rootlayout";
import ServicesLayout from "./layouts/ServicesLayout";
import ArticleLayout from "./layouts/ArticlesLayout";

// Импорты страниц (Pages)
import Home from "./pages/Home";
import About from "./pages/About";
import Faq from "./pages/Faq";
import Create from "./pages/Create";
import Articles from "./pages/article/Articles";
import ArticleDetail from "./pages/article/ArticleDetail";
import ArticlesError from "./pages/article/ArticlesError";

// ИСПРАВЛЕНО: Импортируем Test прямо из корня src, так как он лежит снаружи pages
import Test from "./Test"; 

const routes = createBrowserRouter([
  {
    element: <Rootlayout />,
    children: [
      { element: <Home />, index: true },
      { element: <About />, path: "about" },
      {
        element: <ServicesLayout />,
        path: "services",
        children: [{ path: "faq", element: <Faq /> }],
      },
      { element: <Create />, path: "create" },
      { element: <Test />, path: "test" },
      
      // ИСПРАВЛЕНО: Убрали лишнюю одинокую скобку { , которая ломала код на строке 26!
      {
        element: <ArticleLayout />,
        path: "articles",
        children: [
          { index: true, element: <Articles /> },
          { path: ":id", element: <ArticleDetail /> },
        ],
      },
    ],
    errorElement: <ArticlesError />,
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;