import { FaSearch } from "react-icons/fa";

export default function SearchBar({ placeholderText, searchButtonOnClick }) {
    return (
        <div className="w-full inline-flex items-baseline flex-row">
            <input type="text" className="w-full h-[3rem] shadow-xl bg-white outline outline-2 outline-gray-200 rounded-full mt-3 mb-2 placeholder:font-bold p-4" placeholder={placeholderText} />
            <button className="flex justify-center items-center rounded-md w-[3rem] h-[3rem] shadow-md ml-2 mr-2" onClick={searchButtonOnClick}>
                <FaSearch className="w-4 h-4" />
            </button>
        </div>
    );

}