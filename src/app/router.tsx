import { Route, Routes } from "react-router-dom";

import Layout from "./layout";
import Home from "./pages/home";
import Library from "./pages/library";
import Lyrics from "./pages/lyrics";
import Collection from "./pages/collection";
import Add from "./pages/add";
import Settings from "./pages/settings";
import Search from "./pages/search";
import FullScreen from "./pages/full-screen";

export default function Router() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="library" element={<Library />} />

                <Route path="lyrics" element={<Lyrics />} />
                <Route path="lyrics/:id" element={<Lyrics />} />

                <Route path="collection" element={<Collection />} />
                <Route path="collection/:id" element={<Collection />} />

                <Route path="full-screen" element={<FullScreen />} />
                <Route path="settings" element={<Settings />} />
                <Route path="search" element={<Search />} />
                <Route path="add" element={<Add />} />

                <Route path="*" element={<Home />} />
            </Route>
        </Routes>
    );
}