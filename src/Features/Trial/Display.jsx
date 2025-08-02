import React from 'react'

const Display = (props) => {
    const {url} = props;
     if (url.mime == "application/pdf") {
       return (
         <embed src={url.url} width="600" height="800" type="application/pdf" />
       );
     }

     return <img src={url.url} alt="Preview" style={{ maxWidth: "100%" }} />;
 
}

export default Display
