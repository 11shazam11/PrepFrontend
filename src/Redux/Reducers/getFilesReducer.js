import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 🔸 Initial state
const initialState = {
  questions:[],
  filesId: null,
  currUrl: null,
  file: null,
  error: null,
  isLoading: false,
};

//to upload the file
export const uploadFile = createAsyncThunk(
  "fileUpload",
  async (data, thunkApi) => {
    try {
      const response = await fetch("http://localhost:3000/trials/upload", {
        method: "POST",
        credentials: "include",
        body: data,
      });
      const result = await response.json();
      console.log("Success : ", result);
      return result.createdFile;
    } catch (er) {
      return thunkApi.rejectWithValue(er);
    }
  }
);

//get a file
export const getFile = createAsyncThunk("getFile", async (id, thunkApi) => {
  try {
    const response = await fetch(`http://localhost:3000/trials/${id}`, {
      method: "GET",
      credentials: "include",
    });
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    console.log("CurrUrl data: ",{url,mime:blob.type});
    return thunkApi.fulfillWithValue({url,mime:blob.type});
  } catch (er) {
    return thunkApi.rejectWithValue(er);
  }
});

//get summary
export const getPromptResponse = createAsyncThunk("promptResponse", async(data,thunkApi)=>{
  try{
    const response = await fetch(`http://localhost:3000/trials/dataExtract/${data.id}`,{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({prompt:data.prompt})
    });
    const res = await response.json();
    console.log(res);
    return thunkApi.fulfillWithValue(res);
  }catch(er){
    return thunkApi.rejectWithValue(er);
  }
});

//get Simple questions
export const getSimpleQuestions = createAsyncThunk("simpleQuestions",async (data,thunkApi)=>{
  try{
    const fetchSummary = await thunkApi.dispatch(getPromptResponse(data)).unwrap();
    const response = await fetch(
      `http://localhost:3000/trials/questions/simple`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ summary: fetchSummary.Summary }),
      }
    );
    const allQuestions = await response.json();
    console.log(allQuestions);
  

    return thunkApi.fulfillWithValue(allQuestions.Questions);


  }catch(er){
    return thunkApi.rejectWithValue(er);
  }
})

// 🔸 Redux slice
const getFiles = createSlice({
  name: "files",
  initialState, // ✅ fix casing
  reducers: {
    setLoading(state, action) {
      state.isLoading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    setFile(state, action) {
      state.file = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(uploadFile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(uploadFile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.filesId = action.payload._id;
        state.file = action.payload;
      })
      .addCase(uploadFile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        
      })
      .addCase(getFile.fulfilled, (state, action) => {
        state.currUrl = action.payload;
      }).addCase(getSimpleQuestions.fulfilled,(state,action)=>{
        state.questions.push(action.payload);
      })
  },
});

// 🔸 Exports
export const getFilesReducer = getFiles.reducer;
export const getFilesActions = getFiles.actions;
export const getFilesState = (state) => state.getFiles; // should match store's key
