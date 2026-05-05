import { createSlice } from "@reduxjs/toolkit";
import { registerUser } from "./register";
import { loginUser } from "./login";
import {
  AddComment,
  GetComment,
  GetFeedHome,
  GetHome,
  InfoInformationHome,
  LikeHome,
  RepostHome,
  Upload,
} from "./home";
import {
  AddEducation,
  AddExperience,
  AddUserbyId,
  GetProfile,
  GetSkill,
  GetUserbyId,
  GetUserEducation,
  GetUserExperience,
  SerchSkill,
} from "./profile";
import { GetOrganisations } from "./organisation";
import {
  AddUserConnection,
  GetUserConnection,
  GetUserDirectory,
  GetUserMe,
} from "./user";
import { GetUserJob, GetUserJobSearch, InfoJobById } from "./job";
import {
  DeleteNotification,
  GetNotificationByUser,
  GetNotificationPaned,
} from "./notifications";
import {
  CreateConversation,
  GetConversations,
  GetMessage,
  PostMessage,
} from "./messaging";

interface Item {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: string;
}
interface ItemL {
  email: string;
  password: string;
}
export interface ItemH {
  id: number;
  userId: number;
  organizationId: null;
  content: string;
  imageUrl: string | null;
  createdAt: string;
  likeCount: number;
  likedByMe: false;
  repostCount: number;
  commentCount: number;
  authorName: string;
  authorImageUrl: string | null;
}
export interface ItemF {
  id: number;
  userId: number;
  organizationId: null;
  content: string;
  imageUrl: string | null;
  createdAt: string;
  likeCount: number;
  likedByMe: false;
  repostCount: number;
  commentCount: number;
  authorName: string;
  authorImageUrl: string | null;
}

export interface ItemUserProfil {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string;
  passwordHash: string;
  role: string;
  passwordResetToken: string;
  passwordResetExpires: string;
  createdAt: string;
  updatedAt: string;
  banUntil: string;
  banReason: string;
}
export interface ItemP {
  id: number;
  userId: number;
  user: ItemUserProfil[];
  headline: string;
  bio: string;
  location: string;
  avatarUrl: string | null;
  bannerUrl: string;
  website: string;
  phone: string;
  openToWork: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface ItemO {
  id: number;
  ownerId: number;
  owner: ItemOwner[];
  name: string;
  description: string;
  industry: string;
  location: string;
  website: string;
  logoUrl: string | null;
  bannerUrl: null;
  createdAt: string;
  updatedAt: string;
}
export interface ItemOwner {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string;
  passwordHash: string;
  role: string;
  passwordResetToken: null;
  passwordResetExpires: null;
  createdAt: string;
  updatedAt: string;
  banUntil: null;
  banReason: null;
}
export interface ItemLi {
  likeCount: number;
  likedByMe: boolean;
}
export interface ItemC {
  content: string;
}
export interface ItemRe {
  id: number;
  userId: number;
  organizationId: null;
  content: string;
  imageUrl: string;
  createdAt: string;
  likeCount: number;
  likedByMe: false;
  repostCount: number;
  commentCount: number;
  authorName: string;
  authorImageUrl: string | null;
}
export interface ItemIinfor {
  id: number;
  userId: number;
  organizationId: null;
  content: string;
  imageUrl: string;
  createdAt: string;
  likeCount: number;
  likedByMe: false;
  repostCount: number;
  commentCount: number;
  authorName: string;
  authorImageUrl: string | null;
}
export interface ItemComment {
  id: number;
  postId: number;
  userId: number;
  content: string;
  createdAt: string;
  authorName: string;
  authorImageUrl: string | null;
}
export interface ItemUMe {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: string;
  passwordResetToken: null;
  passwordResetExpires: null;
  createdAt: string;
  updatedAt: string;
  banUntil: null;
  banReason: null;
}

export interface ItemEx {
  userId: number;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export interface ItemEd {
  id: number;
  userId: number;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description: string;
}
export interface ItemDe {
  id: number;
  fullName: string;
  userName: string;
  email: string;
  role: string;
}

export interface ItemByIdUser {
  id: number;
  userId: number;
  headline: string;
  bio: string;
  location: string;
  avatarUrl: string;
  bannerUrl: string;
  website: string;
  phone: string;
  openToWork: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface ItemUser {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string;
  passwordHash: string;
  role: string;
  passwordResetToken: null;
  passwordResetExpires: null;
  createdAt: string;
  updatedAt: string;
  banUntil: null;
  banReason: null;
}
export interface ItemdataAddPrifile {
  id: number;
  userId: number;
  headline: string;
  bio: string;
  location: string;
  avatarUrl: string;
  bannerUrl: string;
  website: string;
  phone: string;
  openToWork: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface ItemEdAdd {
  userId: number;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description: string;
}
export interface ItemExAdd {
  userId: number;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}
export interface ItemotherUser {
  id: number;
  fullName: string;
  imageUrl: null;
  headline: null;
}
interface ItemConnection {
  id: number;
  requesterId: number;
  addresseeId: number;
  status: string;
  createdAt: string;
  otherUser: ItemotherUser;
}
interface ItemJ {
  id: number;
  title: string;
  description: string;
  location: string;
  employmentType: null;
  experienceLevel: null;
  salary: null;
  organizationId: number;
  organizationName: string;
  companyName: string;
  createdAt: string;
}
interface ItemJobById {
  id: number;
  title: string;
  description: string;
  location: string;
  employmentType: string;
  experienceLevel: string;
  salary: string;
  organizationId: number;
  organizationName: string;
  companyName: string;
  createdAt: string;
}
interface ItemSkell {
  id: number;
  name: string;
}
export interface ItemN {
  id: number;
  userId: number;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  link: string;
  createdAt: string;
}
export interface ItemItems {
  id: number;
  userId: number;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  link: string;
  createdAt: string;
}

export interface ItemNPaned {
  items: ItemItems[];
  page: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
  totalCount: number;
}

export interface ItemUserConversation {
    id: number;
    fullName: string;
}
export interface ItemConversation {
  id: number;
  user1Id: number;
  user2Id: number;
  createdAt: string;
  unreadCount:number;
  lastMessagePreview: null;
  lastMessageAt: null;
  user1: ItemUserConversation;
  user2: ItemUserConversation;
}

interface ItemsState {
  dataR: Item[];
  dataL: ItemL[];
  dataH: ItemH[];
  dataC: ItemC[];
  dataP: ItemP | null;
  dataEx: ItemEx[];
  dataEd: ItemEd[];
  dataEdADD: ItemEdAdd[];
  dataJobSearch: ItemJ[] | null;
  dataExADD: ItemEdAdd[];
  dataUMe: ItemUMe[];
  dataO: ItemO[];
  dataF: ItemF[];
  dataDe: ItemDe[];
  dataSkill: ItemSkell[];
  dataJobById: ItemJobById[];
  dataUserbyId: ItemByIdUser[];
  dataComment: ItemComment[];
  dataIinfor: ItemIinfor[] | null;
  dataLi: ItemLi[];
  dataJ: ItemJ[];
  dataMessages: any[];
  dataConversations: ItemConversation[];
  dataNotif: ItemN[] | null;
  dataNotifPaned: ItemNPaned | null;
  dataConnection: ItemConnection[];
  dataRe: ItemRe[];
  dataAddPrifile: ItemdataAddPrifile[];
  fileUrl: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: ItemsState = {
  dataR: [],
  dataL: [],
  dataH: [],
  dataP: null,
  dataUMe: [],
  dataConnection: [],
  dataEx: [],
  dataEd: [],
  dataJobSearch: null,
  dataEdADD: [],
  dataExADD: [],
  dataO: [],
  dataJobById: [],
  dataAddPrifile: [],
  dataUserbyId: [],
  dataLi: [],
  dataRe: [],
  dataDe: [],
  dataJ: [],
  dataMessages: [],
  dataConversations: [],
  dataSkill: [],
  dataC: [],
  dataNotif: null,
  dataNotifPaned: null,
  dataComment: [],
  dataF: [],
  dataIinfor: [],
  loading: false,
  fileUrl: null,
  error: null,
};

export const registerSlice = createSlice({
  name: "csliceounter",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.dataR = action.payload;
      })
      .addCase(registerUser.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.dataL = action.payload;
      })
      .addCase(loginUser.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetHome.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetHome.fulfilled, (state, action) => {
        state.loading = false;
        state.dataH = action.payload;
      })
      .addCase(GetHome.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.dataP = action.payload;
      })
      .addCase(GetProfile.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetOrganisations.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetOrganisations.fulfilled, (state, action) => {
        state.loading = false;
        state.dataO = action.payload;
      })
      .addCase(GetOrganisations.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(Upload.pending, (state) => {
        state.loading = true;
      })
      .addCase(Upload.fulfilled, (state, action) => {
        state.loading = false;
        state.fileUrl = action.payload.url;
      })

      .addCase(Upload.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(LikeHome.pending, (state) => {
        state.loading = true;
      })
      .addCase(LikeHome.fulfilled, (state, action) => {
        state.loading = false;
        state.dataLi = action.payload;
      })

      .addCase(LikeHome.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(RepostHome.pending, (state) => {
        state.loading = true;
      })
      .addCase(RepostHome.fulfilled, (state, action) => {
        state.loading = false;
        state.dataRe = action.payload;
      })
      .addCase(RepostHome.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(AddComment.pending, (state) => {
        state.loading = true;
      })
      .addCase(AddComment.fulfilled, (state, action) => {
        state.loading = false;
        state.dataC = action.payload;
      })
      .addCase(AddComment.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(InfoInformationHome.pending, (state) => {
        state.loading = true;
      })
      .addCase(InfoInformationHome.fulfilled, (state, action) => {
        state.loading = false;
        state.dataIinfor = action.payload;
      })
      .addCase(InfoInformationHome.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetFeedHome.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetFeedHome.fulfilled, (state, action) => {
        state.loading = false;
        state.dataF = action.payload;
      })
      .addCase(GetFeedHome.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetComment.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetComment.fulfilled, (state, action) => {
        state.loading = false;
        state.dataComment = action.payload;
      })
      .addCase(GetComment.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetUserMe.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetUserMe.fulfilled, (state, action) => {
        state.loading = false;
        state.dataUMe = action.payload;
      })
      .addCase(GetUserMe.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetUserExperience.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetUserExperience.fulfilled, (state, action) => {
        state.loading = false;
        state.dataEx = action.payload;
      })
      .addCase(GetUserExperience.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetUserDirectory.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetUserDirectory.fulfilled, (state, action) => {
        state.loading = false;
        state.dataDe = action.payload;
      })
      .addCase(GetUserDirectory.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetUserbyId.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetUserbyId.fulfilled, (state, action) => {
        state.loading = false;
        state.dataUserbyId = action.payload;
      })
      .addCase(GetUserbyId.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetUserEducation.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetUserEducation.fulfilled, (state, action) => {
        state.loading = false;
        state.dataEd = action.payload;
      })
      .addCase(GetUserEducation.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(AddUserbyId.pending, (state) => {
        state.loading = true;
      })
      .addCase(AddUserbyId.fulfilled, (state, action) => {
        state.loading = false;
        state.dataUserbyId = action.payload;
      })
      .addCase(AddUserbyId.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(AddEducation.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(AddEducation.fulfilled, (state, action) => {
        state.loading = false;
        state.dataEdADD = action.payload;
      })
      .addCase(AddEducation.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(AddExperience.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(AddExperience.fulfilled, (state, action) => {
        state.loading = false;
        state.dataExADD = action.payload;
      })
      .addCase(AddExperience.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(AddUserConnection.pending, (state, action: any) => {
        state.loading = true;
      })
      .addCase(AddUserConnection.fulfilled, (state, action) => {
        state.loading = false;
        state.dataComment = action.payload;
      })
      .addCase(AddUserConnection.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetUserJob.pending, (state, action: any) => {
        state.loading = true;
      })
      .addCase(GetUserJob.fulfilled, (state, action) => {
        state.loading = false;
        state.dataJ = action.payload;
      })
      .addCase(GetUserJob.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(InfoJobById.pending, (state, action: any) => {
        state.loading = true;
      })
      .addCase(InfoJobById.fulfilled, (state, action) => {
        state.loading = false;
        state.dataJobById = action.payload;
      })
      .addCase(InfoJobById.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetUserConnection.pending, (state, action: any) => {
        state.loading = true;
      })
      .addCase(GetUserConnection.fulfilled, (state, action) => {
        state.loading = false;
        state.dataConnection = action.payload;
      })
      .addCase(GetUserConnection.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetSkill.pending, (state, action: any) => {
        state.loading = true;
      })
      .addCase(GetSkill.fulfilled, (state, action) => {
        state.loading = false;
        state.dataSkill = action.payload;
      })
      .addCase(GetSkill.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetNotificationByUser.pending, (state, action: any) => {
        state.loading = true;
      })
      .addCase(GetNotificationByUser.fulfilled, (state, action) => {
        state.loading = false;
        state.dataNotif = action.payload;
      })
      .addCase(GetNotificationByUser.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetNotificationPaned.pending, (state, action: any) => {
        state.loading = true;
      })
      .addCase(GetNotificationPaned.fulfilled, (state, action) => {
        state.loading = false;
        state.dataNotifPaned = action.payload;
      })
      .addCase(GetNotificationPaned.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetUserJobSearch.pending, (state, action: any) => {
        state.loading = true;
      })
      .addCase(GetUserJobSearch.fulfilled, (state, action) => {
        state.loading = false;
        state.dataJobSearch = action.payload;
      })
      .addCase(GetUserJobSearch.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(DeleteNotification.pending, (state) => {
        state.loading = true;
      })
      .addCase(DeleteNotification.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(DeleteNotification.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(SerchSkill.pending, (state) => {
        state.loading = true;
      })
      .addCase(SerchSkill.fulfilled, (state, action: any) => {
        state.loading = false;
        state.dataSkill = action.payload;
      })
      .addCase(SerchSkill.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GetMessage.fulfilled, (state, action) => {
        state.loading = false;
        state.dataMessages = action.payload;
      })
      .addCase(PostMessage.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(GetConversations.fulfilled, (state, action) => {
        state.loading = false;
        state.dataConversations = action.payload;
      })
      .addCase(CreateConversation.fulfilled, (state, action) => {
        state.loading = false;
      });
  },
});

export default registerSlice.reducer;
