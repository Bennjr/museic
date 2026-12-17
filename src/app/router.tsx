import { Route, Routes } from "react-router-dom";

import Layout from "./layout";
import Home from "./pages/common/home";
import Library from "./pages/common/library";
import Lyrics from "./pages/common/lyrics";
import Collection from "./pages/common/collection";
import Add from "./pages/common/add";
import Settings from "./pages/window/settings";
import Search from "./pages/common/search";
import FullScreen from "./pages/common/single";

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