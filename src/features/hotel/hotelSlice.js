import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";

export const addHotel = createAsyncThunk(
    'hotel/addHotel',
    async (input) => {
        try {
            const docRef = await addDoc(collection(db, "hotel"), {input});
        } catch (error) {
            window.alert("Something went wrong")
        }
    }
);

export const fetchHotel = createAsyncThunk(
    'hotel/fetchHotel',
    async () => {
        try {
            const querySnapshot  = await getDocs(collection(db, "hotel"));
            const hotelSnap = querySnapshot.map((hotel) => {
                
            })

        } catch (error) {
            window.alert("Something went wrong")
        }
    }
);

const hotelSlice = createSlice({
    name: "hotel",
    initialState: {
        hotel: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(addHotel.fulfilled, (state, action) => {
            state.hotel.push(action.payload);
        })
        builder.addCase(fetchHotel.fulfilled, (state, action) => {
            
        })
    }
});

export default hotelSlice.reducer;
