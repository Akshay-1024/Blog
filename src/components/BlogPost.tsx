// Define what the box needs for adding props 
export interface BlogPostProps{
    id: number;
    title: string;
    content: string;
    onDelete: (id: number) => void;
}

function BlogPost(props: BlogPostProps) {

    const boxStyle = {
            border: '1px solid grey',
            padding: '10px',
            margin: '10px 0'
    }
    return (
        <div style={boxStyle}>
            <h2>{props.title}</h2>
            <p>{props.content}</p>

            <button
            onClick={() => props.onDelete(props.id)}
            style={{color: "red"}}
            >Delete Post</button>
        </div>
    )
}

export default BlogPost