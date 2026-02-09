import React from 'react';
import csvToObj from "csv-to-js-parser";

function App() {
  const [fileContent, setFileContent] = React.useState(null);

  const onFileUploadChange = (event) => {
    const fileReader = new FileReader();
    const file = event.target.files[0];

    fileReader.readAsText(file, "UTF-8");
    fileReader.onload = e => {
      const content = e.target.result;
      console.log(content);
      setFileContent(csvToObj.csvToObj(content));
    };
  }

  React.useEffect(() => {
    if (!fileContent) {
      return;
    }
    
    debugger;
  }, [fileContent]);

  return (
    <div>
      <input type='file' onChange={onFileUploadChange}/>
    </div>
  );
}

export default App;
