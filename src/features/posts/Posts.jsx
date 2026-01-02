import { useEffect } from 'react'
import { useSelector, useDispatch } from "react-redux"
import { fetchPosts } from './postSlice';

const Posts = () => {
    const { postList, loading, error } = useSelector(state => state.posts)
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchPosts());
    }, [dispatch])
    return (
        <div>
            <h1>Posts</h1>
            {error && <h1>{error}</h1>}
            {loading ? <h1>Loading...</h1> :
                postList.map((post, idx) => {
                    return (
                        <p key={idx}>{idx + 1} {post.title}</p>
                    )
                })
            }
        </div>
    )
}

export default Posts