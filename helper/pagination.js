module.exports = (objectPagination, query, countTask) => {
    if (query.page)
    {
        objectPagination.currentPage = parseInt(query.page);
    }

    objectPagination.skip = (objectPagination.currentPage - 1)*objectPagination.limitItem;

    const totalPage = Math.ceil(countTask/objectPagination.limitItem);

    objectPagination.totalPage = totalPage;
}