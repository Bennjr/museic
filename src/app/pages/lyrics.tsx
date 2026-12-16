import CustomSelect from "@/components/common/custom-select"
import { useState } from "react"

export default function Lyrics() {
    const [text, setText] = useState("Something")
    return (
        <div className="page-default w-full h-full overflow-y-scroll">
            <div className="w-full h-12 bg-extra p-2">
                <p>Song banner</p>
            </div>
            <div className="w-full h-full grid grid-cols-2">
                <section className="w-full h-full p-4 flex flex-col gap-2">
                    <CustomSelect />
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="w-full h-full resize-none"
                    />
                </section>
                <section className="w-full h-full p-4 flex flex-col gap-2">
                    <CustomSelect />
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="w-full h-full resize-none"
                    />
                </section>
            </div>
        </div>
    )
}