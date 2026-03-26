import {createSlice} from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
        avatar: 'https://cdn.bsky.app/img/avatar/plain/did:plc:cgwt7z7pvwgxpqdz2ffgprpr/bafkreiatmnovjdboyxo6ld5gycr7itbqt6t6xvujdfsxo4m4lgawj4pqye',
        name: 'grrr'
    },
    reducers: {
        changeAvatar: (state, action) => {
            state.avatar = action.payload || state.avatar;
        },
        changeName: (state, action) => {
            state.name = action.payload;
        }
    }
})

export const {changeAvatar, changeName} = userSlice.actions;
export default userSlice.reducer;