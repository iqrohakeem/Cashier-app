import { useEffect, useState } from "react";
import { getProducts } from "../../services/products";

function useProducts() {
    const [productList, setProductList] = useState([])
    const [searchParam, setSearchParam] = useState({
        limit: 10,
        skip: 0,
        q: ``
    })
    const [paginationInfo, setPaginationInfo] = useState({
        currentPage: 1,
        totalPage: 0,
        totalItem: 0
    })

    const handlePageChange = (page) => {
        setSearchParam ({
            ...searchParam,
            skip: (page * 10) - 10
        })
        setPaginationInfo ({
            ...paginationInfo,
            currentPage: page
        })
    }

    const handleGetProduct = async() => {
        try {
            const response = await getProducts(searchParam);
            if (response.products) {
                setProductList(response.products);
                setPaginationInfo({
                    currentPage: (response.skip / response.limit) + 1,
                    totalPage: response.total % searchParam.limit != 0 ? Math.floor((response.total / searchParam.limit) + 1) : response.total / searchParam.limit,
                    totalItems: response.total
                })
            }
        } catch (error) {
            console.log("Terjadi error pada pengambilan data produk :", error)
        }
    };

    useEffect(() => {
        handleGetProduct()
    }, [searchParam])
    return {
        productList,
        paginationInfo,
        handlePageChange,
    }
}

export default useProducts;