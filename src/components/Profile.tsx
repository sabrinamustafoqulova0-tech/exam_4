import React, { useEffect, useState } from "react";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import {
  AddEducation,
  AddExperience,
  AddUserbyId,
  DeleteEducation,
  DeleteExperience,
  EditEducation,
  EditExperience,
  EditUserbyId,
  GetProfile,
  GetSkill,
  GetUserEducation,
  GetUserExperience,
  SerchSkill,
} from "../features/profile";
import { GetDecoded } from "../utils/token";
import { GetUserMe } from "../features/user";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import { useFormik } from "formik";
import { Upload } from "../features/home";

import type { ItemDe } from "../features/counterSlice";

import { AddUserConnection } from "../features/user";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useNavigate } from "react-router";
import type { AppDispatch } from "../store/store";

const Profile = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [editProfile, setEditProfile] = useState(false);
  const [profileId, setProfileId] = useState(null);
  const [openEducationModal, setOpenEducationModal] = useState(false);
  const [openExperienceModal, setOpenExperienceModal] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const fileUrl = useSelector((state: any) => state.slice.fileUrl);
  const decoded = GetDecoded();
  console.log(decoded, "decoded");

  const formik = useFormik({
    initialValues: {
      userId: "",
      headline: "",
      bio: "",
      location: "",
      avatarUrl: null,
      bannerUrl: "",
      website: "",
      phone: "",
      openToWork: false,
    },

    onSubmit: (values) => {
      const obj = {
        userId: Number(decoded?.sub),
        website: values.website,
        phone: values.phone,
        headline: values.headline,
        bio: values.bio,
        location: values.location,
        avatarUrl: fileUrl,
        bannerUrl: values.bannerUrl,
      };

      if (editProfile) {
        dispatch(EditUserbyId({ id: profileId, obj: obj }));
      } else {
        dispatch(AddUserbyId(obj));
      }

      setOpenModal(false);
      setEditProfile(false);
      formik.resetForm();
    },
  });

  const handleEditProfile = () => {
    setEditProfile(true);

    setProfileId(dataP?.id); 

    formik.setValues({
      userId: Number(decoded?.sub),
      headline: dataP?.headline || "",
      bio: dataP?.bio || "",
      location: dataP?.location || "",
      avatarUrl: null,
      bannerUrl: dataP?.user?.bannerUrl || "",
      website: dataP?.website || "",
      phone: dataP?.user?.phoneNumber || "",
      openToWork: false,
    });

    setOpenModal(true);
  };

  const dataDe = useSelector((state: any) => state.slice.dataDe);
  const dataEx = useSelector((state: any) => state.slice.dataEx);
  const dataSkill = useSelector((state: any) => state.slice.dataSkill);
  const dataEd = useSelector((state: any) => state.slice.dataEd);
  const dataP = useSelector((state: any) => state.slice.dataP);
  const dataUserbyId = useSelector((state: any) => state.slice.dataUserbyId);

  const educationFormik = useFormik({
    initialValues: {
      userId: Number(decoded?.sub),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      description: "",
    },
    enableReinitialize: true,
    onSubmit: (values, { resetForm }) => {
      const obj = {
        userId: Number(decoded?.sub),
        institution: String(values.institution),
        degree: String(values.degree),
        field: String(values.field),
        startDate: String(values.startDate),
        endDate: String(values.endDate),
        description: String(values.description),
      };

      if (editEducationId) {
        dispatch(EditEducation({ id: editEducationId, obj: obj }));
        setEditEducationId(null);
      } else {
        dispatch(AddEducation(obj));
      }

      setOpenEducationModal(false);
      resetForm();
    },
  });
  const experienceFormik = useFormik({
    initialValues: {
      userId: Number(decoded?.sub),
      title: "",
      location: "",
      company: "",
      startDate: "",
      endDate: "",
      description: "",
    },
    enableReinitialize: true,
    onSubmit: (values, { resetForm }) => {
      const obj = {
        userId: Number(decoded?.sub),
        title: String(values.title),
        company: String(values.company),
        location: String(values.location),
        startDate: String(values.startDate),
        endDate: String(values.endDate),
        description: String(values.description),
      };

      if (editExperienceId) {
        dispatch(EditExperience({ id: editExperienceId, obj: obj }));
        setEditExperienceId(null);
      } else {
        dispatch(AddExperience(obj));
      }

      setOpenExperienceModal(false);
      resetForm();
    },
  });

  const handleEditExperience = (ex: any) => {
    setEditExperienceId(ex.id);

    experienceFormik.setValues({
      userId: Number(decoded?.sub),
      title: ex.title || "",
      company: ex.company || "",
      location: ex.location || "",
      startDate: ex.startDate || "",
      endDate: ex.endDate || "",
      description: ex.description || "",
    });

    setOpenExperienceModal(true);
  };
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const [showAll, setShowAll] = useState(false);
  const [search, setSearch] = useState("");
  const [editEducationId, setEditEducationId] = useState(null);
  const [editExperienceId, setEditExperienceId] = useState(null);

  useEffect(() => {
    if (decoded?.sub) {
      dispatch(GetProfile(Number(decoded?.sub)));
      dispatch(GetUserExperience(Number(decoded?.sub)));
      dispatch(GetUserEducation(Number(decoded?.sub)));
      dispatch(GetUserMe());
      dispatch(GetSkill());
    }
  }, [decoded?.sub, dispatch]);

  const handleEditEducation = (education: any) => {
    setEditEducationId(education.id);
    educationFormik.setValues({
      userId: Number(decoded?.sub),
      institution: education.institution || "",
      degree: education.degree || "",
      field: education.field || "",
      startDate: education.startDate || "",
      endDate: education.endDate || "",
      description: education.description || "",
    });
    setOpenEducationModal(true);
  };

  return (
    <>
      <div className="min-h-screen pt-[30px] flex justify-between px-[200px] bg-gray-100 p-4 font-sans text-gray-900">
        <div className="mx-auto max-w-4xl relative">
          <section className="overflow-hidden rounded-xl w-[800px] border border-gray-200 bg-white shadow-sm mb-4">
            <div className="h-48 bg-[#7793E4]"></div>

            <div className="px-6 pb-6">
              <div className="relative -mt-24 mb-4 z-0">
                <img
                  src={
                    import.meta.env.VITE_API_IMAGES + dataUserbyId?.avatarUrl
                  }
                  alt="Avatar"
                  className="h-40 w-40 rounded-full border-4 border-white bg-gray-300 object-cover"
                />
              </div>
              <div className="absolute top-10 right-10 ">
                <ModeEditIcon
                  onClick={handleEditProfile}
                  sx={{
                    backgroundColor: "white",
                    width: "40px",
                    height: "40px",
                    padding: "8px",
                    color: "#7793E4",
                    borderRadius: "50%",
                  }}
                />
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <button
                    onClick={() => setOpenModal(true)}
                    className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm"
                  >
                    Add
                  </button>

                  {openModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                      <div className="bg-white w-[500px] p-6 rounded-xl shadow-lg">
                        <h2 className="text-xl font-bold mb-4">
                          Create Profile
                        </h2>

                        <form
                          onSubmit={formik.handleSubmit}
                          className="flex flex-col gap-3"
                        >
                          <input
                            name="headline"
                            value={formik.values.headline}
                            onChange={formik.handleChange}
                            placeholder="Headline"
                            className="border p-2 rounded"
                          />

                          <input
                            name="bio"
                            value={formik.values.bio}
                            onChange={formik.handleChange}
                            placeholder="Bio"
                            className="border p-2 rounded"
                          />

                          <input
                            name="location"
                            value={formik.values.location}
                            onChange={formik.handleChange}
                            placeholder="Location"
                            className="border p-2 rounded"
                          />

                          <input
                            name="website"
                            value={formik.values.website}
                            onChange={formik.handleChange}
                            placeholder="Website"
                            className="border p-2 rounded"
                          />

                          <input
                            name="phone"
                            value={formik.values.phone}
                            onChange={formik.handleChange}
                            placeholder="Phone"
                            className="border p-2 rounded"
                          />

                          <input
                            type="file"
                            className="hidden"
                            id="file"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              let formData = new FormData();
                              formData.append("file", file);
                              dispatch(Upload(formData));
                            }}
                          />

                          <label
                            htmlFor="file"
                            className="cursor-pointer text-sm text-blue-600"
                          >
                            Upload Avatar
                          </label>

                          <label className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              name="openToWork"
                              checked={formik.values.openToWork}
                              onChange={formik.handleChange}
                            />
                            Open to work
                          </label>

                          <div className="flex justify-end gap-2 mt-3">
                            <button
                              type="button"
                              onClick={() => setOpenModal(false)}
                              className="px-3 py-1 text-gray-600"
                            >
                              Cancel
                            </button>

                            <button
                              type="submit"
                              className="px-4 py-1 bg-blue-600 text-white rounded"
                            >
                              {editProfile ? "Update" : "Save"}
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                  <h1 className="text-2xl font-bold">
                    {dataP?.user?.fullName}
                  </h1>
                  <div className="flex gap-20">
                    <div>
                      <p className="text-md text-gray-700">
                        Email: {dataP?.user?.email}
                      </p>
                      <p className="text-md text-gray-700">
                        Rolle: {dataP?.user?.role}
                      </p>
                      <p className="text-md text-gray-700">
                        Phone: {dataP?.user?.phoneNumber}
                      </p>
                      <p className="text-md text-gray-700">
                        Headline: {dataP?.headline}
                      </p>
                      <p className="text-md text-gray-700">Bio: {dataP?.bio}</p>
                      <p className="text-md text-gray-700">
                        Location: {dataP?.location}
                      </p>
                    </div>
                    <div>
                      <p className="text-md text-gray-700">
                        Banner URL: {dataP?.user?.bannerUrl}
                      </p>
                      <p className="text-md text-gray-700">
                        Website: {dataP?.website}
                      </p>
                      <p className="text-md text-gray-700">
                        Created At: {dataP?.createdAt}
                      </p>
                      <p className="text-md text-gray-700">
                        Updated At: {dataP?.updatedAt}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl w-[800px] border border-gray-200 bg-white p-6 shadow-sm mb-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Education</h2>
              <div className="flex gap-4 text-gray-600 text-xl">
                <button
                  onClick={() => {
                    (setOpenEducationModal(true), formik.setFieldValue);
                  }}
                  className="cursor-pointer text-[30px]"
                >
                  +
                </button>
                {openEducationModal && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white w-[500px] p-6 rounded-xl shadow-lg">
                      {editEducationId ? "Edit Education" : "Add Education"}

                      <form
                        onSubmit={educationFormik.handleSubmit}
                        className="flex flex-col gap-3"
                      >
                        <input
                          name="institution"
                          placeholder="Institution"
                          value={educationFormik.values.institution}
                          onChange={educationFormik.handleChange}
                          className="border p-2 rounded"
                        />

                        <input
                          name="degree"
                          placeholder="Degree"
                          value={educationFormik.values.degree}
                          onChange={educationFormik.handleChange}
                          className="border p-2 rounded"
                        />

                        <input
                          name="field"
                          placeholder="Field"
                          value={educationFormik.values.field}
                          onChange={educationFormik.handleChange}
                          className="border p-2 rounded"
                        />

                        <input
                          name="startDate"
                          placeholder="Start Date"
                          value={educationFormik.values.startDate}
                          onChange={educationFormik.handleChange}
                          className="border p-2 rounded"
                        />

                        <input
                          name="endDate"
                          placeholder="End Date"
                          value={educationFormik.values.endDate}
                          onChange={educationFormik.handleChange}
                          className="border p-2 rounded"
                        />

                        <input
                          name="description"
                          placeholder="Description"
                          value={educationFormik.values.description}
                          onChange={educationFormik.handleChange}
                          className="border p-2 rounded"
                        />

                        <div className="flex justify-end gap-2 mt-3">
                          <button
                            type="button"
                            onClick={() => setOpenEducationModal(false)}
                            className="px-3 py-1 text-gray-600"
                          >
                            Cancel
                          </button>

                          <button
                            type="submit"
                            className="px-4 py-1 bg-blue-600 text-white rounded"
                          >
                            {editEducationId ? "Update" : "Save"}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <div>
                {dataEd?.map((ed:any) => {
                  return (
                    <div className="border flex justify-between m-[20px] rounded-2xl border-gray-500 p-[20px]">
                      <div>
                        <h3>
                          <span className="font-bold  h-4">Institution: </span>
                          {ed?.institution}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">Degree: </span>
                          {ed?.degree}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">Field: </span>
                          {ed?.field}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">Start Date: </span>
                          {ed?.startDate}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">End Date: </span>
                          {ed?.endDate}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">
                            Current Position:{" "}
                          </span>
                          {ed?.isCurrent ? "Yes" : "No"}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">Description: </span>
                          {ed?.description}
                        </h3>
                      </div>
                      <div>
                        <span
                          onClick={() => handleEditEducation(ed)}
                          className="cursor-pointer text-[20px]"
                        >
                          ✎
                        </span>{" "}
                        <span
                          onClick={() =>
                            dispatch(
                              DeleteEducation({
                                id: ed.id,
                                userId: Number(decoded?.sub),
                              }),
                            )
                          }
                          className="cursor-pointer text-[20px] text-red-500"
                        >
                          🗑
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <div className="flex flex-col md:flex-row gap-4">
            <section className="flex-1 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Experience</h2>
                <div className="flex gap-4 text-gray-600">
                  <button
                    onClick={() => setOpenExperienceModal(true)}
                    className="cursor-pointer text-[30px]"
                  >
                    +
                  </button>
                  {openExperienceModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                      <div className="bg-white w-[500px] p-6 rounded-xl shadow-lg">
                        <h2 className="text-xl font-bold mb-4">
                          {editExperienceId
                            ? "Edit Experience"
                            : "Add Experience"}
                        </h2>

                        <form
                          onSubmit={experienceFormik.handleSubmit}
                          className="flex flex-col gap-3"
                        >
                          <input
                            name="title"
                            placeholder="Title"
                            value={experienceFormik.values.title}
                            onChange={experienceFormik.handleChange}
                            className="border p-2 rounded"
                          />

                          <input
                            name="location"
                            placeholder="Location"
                            value={experienceFormik.values.location}
                            onChange={experienceFormik.handleChange}
                            className="border p-2 rounded"
                          />

                          <input
                            name="company"
                            placeholder="Company"
                            value={experienceFormik.values.company}
                            onChange={experienceFormik.handleChange}
                            className="border p-2 rounded"
                          />

                          <input
                            name="startDate"
                            placeholder="Start Date"
                            value={experienceFormik.values.startDate}
                            onChange={experienceFormik.handleChange}
                            className="border p-2 rounded"
                          />

                          <input
                            name="endDate"
                            placeholder="End Date"
                            value={experienceFormik.values.endDate}
                            onChange={experienceFormik.handleChange}
                            className="border p-2 rounded"
                          />

                          <input
                            name="description"
                            placeholder="Description"
                            value={experienceFormik.values.description}
                            onChange={experienceFormik.handleChange}
                            className="border p-2 rounded"
                          />

                          <div className="flex justify-end gap-2 mt-3">
                            <button
                              type="button"
                              onClick={() => setOpenExperienceModal(false)}
                              className="px-3 py-1 text-gray-600"
                            >
                              Cancel
                            </button>

                            <button
                              type="submit"
                              className="px-4 py-1 bg-blue-600 text-white rounded"
                            >
                              {editExperienceId ? "Update" : "Save"}
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                {dataEx?.map((ex:any) => {
                  return (
                    <div className="border flex justify-between m-[20px] rounded-2xl border-gray-500 p-[20px]">
                      <div>
                        <h3>
                          <span className="font-bold  h-4">Title </span>
                          {ex?.title}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">Location </span>
                          {ex?.location}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">Company: </span>
                          {ex?.company}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">Start Date: </span>
                          {ex?.startDate}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">End Date: </span>
                          {ex?.endDate}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">
                            Current Position:
                          </span>
                          {ex?.isCurrent ? "Yes" : "No"}
                        </h3>
                        <h3>
                          <span className="font-bold  h-4">Description: </span>
                          {ex?.description}
                        </h3>
                      </div>
                      <span
                        onClick={() => handleEditExperience(ex)}
                        className="cursor-pointer text-[30px]"
                      >
                        ✎
                      </span>

                      <span
                        onClick={() =>
                          dispatch(
                            DeleteExperience({
                              id: ex.id,
                              userId: Number(decoded?.sub),
                            }),
                          )
                        }
                        className="cursor-pointer text-[20px] text-red-500"
                      >
                        🗑
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="flex-1 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Skills</h2>
                <div className="flex gap-2 text-gray-600">
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search skills..."
                    className="px-3 py-2 border rounded-lg w-[150px]"
                  />
                  <button
                    onClick={() => dispatch(SerchSkill(search))}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                  >
                    Search
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  {(showAll ? dataSkill : dataSkill?.slice(0, 5))?.map((e:any) => {
                    return (
                      <React.Fragment key={e.id}>
                        <div className="flex justify-between">
                          <p className="font-bold text-sm py-[10px]">
                            {e.name}
                          </p>
                        </div>
                        <hr className="border-gray-200" />
                      </React.Fragment>
                    );
                  })}

                  {dataSkill?.length > 5 && (
                    <button
                      onClick={() => setShowAll(!showAll)}
                      className="mt-3 w-full text-center py-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-sm font-medium text-gray-600 transition"
                    >
                      {showAll ? "Show less" : "Show all"}
                    </button>
                  )}
                </div>
              </div>
            </section>
          </div>
        </div>
        <div className="flex w-[250px] flex-col gap-4">
          <section className="rounded-xl  border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-500 font-bold">Язык профиля</span>
              <span className="cursor-pointer text-gray-400 text-[20px]">
                ✎
              </span>
            </div>
            <hr className="my-2" />
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 font-bold">
                Public profile & URL
              </span>
              <span className="cursor-pointer text-gray-400 text-[20px]">
                ✎
              </span>
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div>
              <h2 className="mb-4 font-bold text-gray-700">Users</h2>
              {dataDe?.slice(0, 3).map((u: ItemDe) => {
                return (
                  <>
                    <div
                      onClick={() => {
                        navigate(`/layout/user/${u.id}`);
                      }}
                      className="flex gap-3 mb-4 border-b border-gray-200 pb-4"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-bold leading-tight">
                          {u.fullName}
                        </span>
                        <span className="text-xs text-gray-500">
                          Email: {u.userName}
                        </span>
                        <span className="text-xs text-gray-500">
                          Role: {u.role}
                        </span>

                        <button
                          onClick={(event) => {
                            (dispatch(AddUserConnection(u.id)),
                              event.stopPropagation(),
                              setOpen(true));
                          }}
                          className="mt-4 cursor-pointer px-4 py-1.5 rounded-full bg-white border flex items-center gap-2"
                        >
                          <PersonAddIcon fontSize="small" />
                          Connect
                        </button>

                        <Snackbar
                          open={open}
                          autoHideDuration={3000}
                          onClose={() => setOpen(false)}
                          anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "right",
                          }}
                        >
                          <Alert
                            onClose={() => setOpen(false)}
                            severity="success"
                            variant="filled"
                            sx={{ width: "100%", backgroundColor: "blue" }}
                          >
                            Panding
                          </Alert>
                        </Snackbar>
                      </div>
                    </div>
                  </>
                );
              })}
            </div>

            <Button
              onClick={() => navigate("/layout/network")}
              variant="contained"
              sx={{ borderRadius: "40px", marginLeft: "60px" }}
            >
              Show more ▾
            </Button>
          </section>
        </div>
      </div>
    </>
  );
};

export default Profile;
