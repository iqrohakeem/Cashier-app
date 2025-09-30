import API from "../index"

export const getProducts = async(param) => {
    let query = []
    if (param.q.length > 0) {
        query.push(`q=${param.q}`)
    }
    if (param.skip > 0) {
        query.push(`skip=${param.skip}`)
    }
    if (param.limit > 0) {
        query.push(`limit=${param.limit}`)
    }

    let finalParam = query.length > 0 ? `?${query.join(`&`)}` : ""

    try {
        const response = await API.get(
            `${process.env.REACT_APP_BASE_URL}/products${finalParam}`);
            return response.data
    } catch (error) {
        if (error.response) {
            return error.response.data
        } else {
            const res = {
                meassage: "Internal server error"
            }
        }
    }
}