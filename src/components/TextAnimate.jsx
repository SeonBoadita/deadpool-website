import React from 'react'

const TextAnimate = ({bgText}) => {
    return (
        <>
            {
                bgText.split("").map((char, index) => {
                    // console.log("Character:", char, "Index:", index);
                    return (
                        <span key={index} className="char h-[5vw] inline-block relative" style={{ marginRight: "4vw" }}>
                            {char}
                        </span>
                    )
                })
            }
        </>
    )
}

export default TextAnimate
