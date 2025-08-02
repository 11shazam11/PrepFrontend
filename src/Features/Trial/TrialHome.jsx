import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import style from "./home.module.css";
import { getFilesState } from "../../Redux/Reducers/getFilesReducer";
import {
  uploadFile,
  getFile,
  getPromptResponse,
  getSimpleQuestions,
} from "../../Redux/Reducers/getFilesReducer";
import Display from "./Display";
import { useNavigate } from "react-router-dom";

const TrialHome = () => {
  const [file, setFile] = useState(null);
  const dispatch = useDispatch();
  const { currUrl, filesId, questions } = useSelector(getFilesState);
  const promptRef = useRef();
  const navigate = useNavigate();

  //Prompt Hnadeling
  function hadnelPrompt(e) {
    e.preventDefault();
    const prompt = promptRef.current.value;
    const data = {
      id: filesId,
      prompt,
    };
    dispatch(getPromptResponse(data));
    promptRef.current.value = " ";
  }
  //handelQuestions
  async function handelQuestions() {
    const prompt =
      "Get me a brief summary of this file.Search the web for the topic related only and give the brief summary atleast 2 times the original content";
    const data = {
      id: filesId,
      prompt,
    };
    const resultAction = await dispatch(getSimpleQuestions(data));
    if (getSimpleQuestions.fulfilled.match(resultAction)) {
      navigate("/questions"); // 🚀 Navigate on success
    } else {
      console.error("Failed to generate questions");
    }
  }

  //File Hnadeling
  function handleFileChange(e) {
    setFile(e.target.files[0]);
  }

  function handleForm(e) {
    e.preventDefault();
    if (!file) {
      alert("Please select a file first");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    //dispatch the uplaod function
    dispatch(uploadFile(formData))
      .unwrap()
      .then((uploaded) => {
        dispatch(getFile(uploaded._id));
      })
      .catch((er) => console.log(er));
  }

  return (
    <div className={style.container}>
      <div className={style.leftPanel}>
        <h1 className={style.heading}>Welcome to the Trial Home</h1>
        <form onSubmit={hadnelPrompt} className={style.promptForm}>
          <input
            placeholder="Please enter the prompt"
            ref={promptRef}
            className={style.promptInput}
          />
          <button disabled={!filesId} type="submit" className={style.sendBtn}>
            Send
          </button>
        </form>
        <button onClick={handelQuestions} className={style.questionBtn}>
          Get Simple Questions
        </button>
      </div>

      <div className={style.rightPanel}>
        <form onSubmit={handleForm} className={style.uploadForm}>
          <label className={style.uploadLabel}>Upload your file</label>
          <input
            type="file"
            onChange={handleFileChange}
            className={style.fileInput}
          />
          <button type="submit" className={style.uploadBtn}>
            Submit
          </button>
        </form>
        {currUrl ? <Display url={currUrl} /> : null}
      </div>
    </div>
  );

};

export default TrialHome;
