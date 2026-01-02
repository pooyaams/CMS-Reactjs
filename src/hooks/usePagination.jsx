import {useEffect, useState} from "react";

function UsePagination(totalItems, itemsPerPage) {
    const [currentPage, setCurrentPage] = useState(1);

    const pagesCount = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    useEffect(() => {
        if (currentPage > pagesCount && pagesCount >= 1) {
            setCurrentPage(pagesCount);
        }
    }, [totalItems]);



    const onPageChange = (page) => setCurrentPage(page);

    return {currentPage, pagesCount, onPageChange, startIndex, endIndex};
}

export default UsePagination;