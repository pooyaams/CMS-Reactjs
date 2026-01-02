import {useEffect, useState} from "react";

const useFetch = (url) => {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [refetch, setRefetch] = useState(true);

    useEffect(() => {

        const controller = new AbortController();

        const fetchUser = async () => {

            setLoading(true);
            setError(null);

            try {

                const response = await fetch(url, {signal: controller.signal});

                if (response.ok) {

                    const data = await response.json();
                    setData(data);

                } else {
                    setError("Something went wrong");
                }

            } catch (error) {

                setError(error.message);
            } finally {

                setLoading(false);
            }
        }

        fetchUser();
        return () => controller.abort();

    }, [url, refetch]);

    const post = async (body) => {
        const res = await fetch(url, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(body),
        });
        setRefetch(prev => !prev);

        return res;
    }

    const del = async (id) => {
        const res = await fetch(`${url}/${id}`, {method: "DELETE"});
        setRefetch(prev => !prev);

        return res;
    }

    const update = async (id, body) => {

        const res = await fetch(`${url}/${id}`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(body),
        });
        setRefetch(prev => !prev);

        return res;
    }

    return {data, error, loading, post, del, update};
}

export default useFetch