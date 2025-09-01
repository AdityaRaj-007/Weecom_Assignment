import { columns } from "@/products/columns";
import { DataTable } from "@/products/DataTable";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";

const fetchProducts = async (pageIndex: number, pageSize: number) => {
  const skip = pageIndex * pageSize;

  const response = await fetch(
    `https://dummyjson.com/products?limit=${pageSize}&skip=${skip}&delay=1000`
  );

  if (!response.ok) {
    throw new Error("Some error occured while fetching product data!");
  }

  return response.json();
};

const Main = () => {
  const [{ pageIndex, pageSize }, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const pagination = useMemo(
    () => ({ pageIndex, pageSize }),
    [pageIndex, pageSize]
  );

  const { data, isPending, isError } = useQuery({
    queryKey: ["fetchProduct", pageIndex, pageSize],
    queryFn: () => fetchProducts(pageIndex, pageSize),
    staleTime: 60 * 1000,
  });

  // const [data, setData] = useState<{ products: Product[]; total: number }>({
  //   products: [],
  //   total: 0,
  // });
  // const [isLoading, setLoading] = useState(true);

  const pageCount = data?.total ? Math.ceil(data.total / pageSize) : -1;

  // const fetchData = useCallback(async () => {
  //   setLoading(true);
  //   const skip = pageIndex * pageSize;

  //   try {
  //     const response = await fetch(
  //       `https://dummyjson.com/products?limit=${pageSize}&skip=${skip}&delay=1000`
  //     );
  //     const result = await response.json();
  //     console.log(result);
  //     setData(result);
  //   } catch (error) {
  //     console.error("Failed to fetch data:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // }, [pageIndex, pageSize]);

  // useEffect(() => {
  //   fetchData();
  // }, [fetchData]);

  const defaultData = useMemo(() => [], []);

  if (isError) {
    return (
      <div className="text-red-500">
        Error occured while fetching product data!
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <DataTable
        columns={columns}
        data={data?.products ?? defaultData}
        isLoading={isPending}
        pageCount={pageCount}
        pagination={pagination}
        setPagination={setPagination}
      />
    </div>
  );
};

export default Main;
