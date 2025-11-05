import React from "react";
import "./Tag.css";

const Tag = ({tagName}) => {
    return(
        <button type="button" className="tag-button">
            {tagName}
        </button>
    );
} ;
export default Tag;