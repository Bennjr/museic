export default function CustomSelect() {
    const data = [{ "name": "opt1", "id": "some id" }, { "name": "opt2", "id": "some id" }]
    return (
        <select name="Translation">
            {data.map((opt: any) => (
                <option>{opt.name}</option>
            ))}
        </select>
    )
}