import React, { useEffect, useState } from "react";
import "./Quotes.css";

function Quotes() {

    const [quote, setquote] = useState("");
    const [author, setauthor] = useState("");
    const [liked, setLiked] = useState(false);
    const [likedQuotes, setLikedQuotes] = useState([]);


    async function getQuotes() {
        let res = await fetch("https://dummyjson.com/quotes/random")
        let data = await res.json();

        setquote(data.quote)
        setauthor(data.author)

        setLiked(false)
    }
    useEffect(() => {
        getQuotes();
    }, [])



    useEffect(() => {
        const storedQuotes = localStorage.getItem("likedQuotes")

        if (storedQuotes) {
            setLikedQuotes(JSON.parse(storedQuotes))
        }
    }, [])

    useEffect(() => {
        localStorage.setItem(
            "likedQuotes",
            JSON.stringify(likedQuotes)
        )
    }, [likedQuotes])






    const toggleHeart = () => {

        if (liked) {
            setLiked(false)
            setLikedQuotes(
                likedQuotes.filter(q => q.quote !== quote)
            )
        } else {
            setLiked(true)
            setLikedQuotes([
                ...likedQuotes,
                { quote, author }
            ])
        }
    };

    return (
        <div className="page">
            <div className="quote-card">
                <div className="top-section">
                    <h1>Motivational Quotes</h1>

                    <div className="buttons">
                        <button className="new-btn" onClick={getQuotes}>
                            New Quote
                        </button>

                    </div>
                </div>


                <div className="quote-section">
                    <button
                        className={`heart ${liked ? "liked" : ""}`}
                        onClick={toggleHeart}
                    >
                        ❤️
                    </button>

                    <p className="quote-text">
                        "{quote}"
                    </p>

                    <span className="author">— {author}</span>
                </div>

            </div>


            <div className="liked-container">
                <h2>Liked Quotes ({likedQuotes.length})</h2>

                {likedQuotes.map((q) => {
                    return (
                        <div key={q.quote} className="liked-card">
                            <p>"{q.quote}"</p>
                            <span>— {q.author}</span>
                        </div>
                    )

                })}
            </div>
        </div>
    );
}

export default Quotes;