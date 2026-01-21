type Ioption = {
  page?: number | string;
  limit?: number | string;
  sortBy?: string;
  sortOrder?: string;
};

type IOptionresult = {
  page: number;
  limit: number;
  skip: number;
  sortBy: string;
  sortOrder: string;
};

const paginationSortingHelper = (options: Ioption): IOptionresult => {
  const page = Number(options.page ?? 1);
  const limit = Number(options.limit ?? 5);
  const skip = (page - 1) * limit;

  const sortBy = (options.sortBy as string) || "createdAt";
  const sortOrder = (options.sortOrder as string) || "asc";

  return {
    page,
    limit,
    skip,
    sortBy,
    sortOrder,
  };
};

export default paginationSortingHelper;
