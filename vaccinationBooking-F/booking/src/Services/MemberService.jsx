import axios from "axios";

const MEMBER_URL = `http://localhost:9798/vbs/member`;
const ID_URL = `http://localhost:9798/vbs/member-id`;
const OTHER_URL = `http://localhost:9798/vbs/member-other`;
const STAT_URL = `http://localhost:9798/vbs/member-status`
const ME_URL = `http://localhost:9798/vbs/member-me`;
export const saveMember = (member) => {
    return axios.post(MEMBER_URL, member);
}

export const updateMember = (member) => {
    return axios.post(MEMBER_URL, member);
}

export const displayAllMember = () => {
    return axios.get(MEMBER_URL);
}

export const displayMemberById = (id) => {
    return axios.get(MEMBER_URL + '/' + id);
}

{/*export const deleteMemberById = (id) => {
    return axios.delete(Member_URL + '/' + id);
}*/}

export const generateMemberId = () => {
    return axios.get(ID_URL);
}

export const generateCurrentMember = () => {
    return axios.get(OTHER_URL);
}

export const getMemberStatusByUsername = () => {
    return axios.get(STAT_URL);
}

export const getMemberByUsername = () =>{
    return axios.get(ME_URL);
}

export const getAdminStatusByUsername = () => {
    return axios.get("http://localhost:9798/vbs/admin-status");
};

