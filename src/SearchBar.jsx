import { FaSearch } from "react-icons/fa";

export default function SearchBar({ placeholderText, searchOnInput, additionalButtons }) {
    return (
        <div className="w-full inline-flex items-baseline flex-row gap-2">
            <FaSearch className="w-4 h-4" />
            <input type="text" className="w-full h-[3rem] shadow-xl bg-white outline outline-2 outline-gray-200 rounded-full mt-3 mb-2 placeholder:font-bold p-4" placeholder={placeholderText} onChange={(e) => searchOnInput(e.target.value)}/>
            {additionalButtons}
        </div>
    );

}