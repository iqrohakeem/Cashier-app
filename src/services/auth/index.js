import API from "../index"

export const postLogin = async(Body) => {
    try {
        const response = await API.post(`${process.env.REACT_APP_BASE_URL}/auth/login`, Body, {})
        return response.data
    } catch (error) {
        if (error.response) {
            return error.response.data
        } else {
            const res = {
                message: "Internal server error"
            }
            return res
        }
    }
}

// Method post memiliki tiga parameter, parameter pertama adalah "Full url", parameter kedua adalah "Body/Object" yang akan kita kirim ke API
// parameter ke tiga adalah "Config API" 

// dalam config, biasanya memuat API key atau API authorization atau bentuk response unik diluar json