import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AddUserConnection, GetUserDirectory } from "../features/user";
import { GetUserbyId } from "../features/profile";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import type { AppDispatch } from "../store/store";
import Button from "@mui/material/Button";
import { CreateConversation } from "../features/messaging";

const UserInfo = () => {

  const dispatch = useDispatch<AppDispatch>();
  const dataDe = useSelector((state: any) => state.slice.dataDe);
  const dataUserbyId = useSelector((state: any) => state.slice.dataUserbyId);
  const navigate = useNavigate();

  const { id } = useParams();

  const handleMessage = async () => {
  await dispatch(CreateConversation(Number(id)));
  
  navigate("/layout/messaging");
};
  const [open, setOpen] = useState(false);
  useEffect(() => {
    dispatch(GetUserDirectory());
    dispatch(GetUserbyId(Number(id)));
  }, [dispatch]);
  return (
    <>
      <div className="bg-[#E9EDED] h-[100%]">
        <div className="flex  justify-between px-[200px] mt-[-20px] pt-[50px] pb-[200px]">
          <div>
            <section className="overflow-hidden  rounded-xl w-[800px] border border-gray-200 bg-white shadow-sm mb-4">
              <div className="h-48 bg-[#7793E4]"></div>

              <div className="px-6  pb-6">
                <div className="relative -mt-24 mb-4 z-0">
                  <img
                    src={dataUserbyId?.avatarUrl}
                    alt="Avatar"
                    className="h-40 w-40 rounded-full border-4 border-white bg-gray-300 object-cover"
                  />
                </div>
                <div className="flex gap-20">
                  <div>
                    <h1>
                      {" "}
                      <span className="font-bold">Full Name: </span>
                      {dataUserbyId?.user?.fullName}
                    </h1>
                    <h1>
                      {" "}
                      <span className="font-bold">Email: </span>
                      {dataUserbyId?.user?.email}
                    </h1>
                    <h1>
                      {" "}
                      <span className="font-bold">Phone Number: </span>
                      {dataUserbyId?.user?.phoneNumber}
                    </h1>
                    <h1>
                      {" "}
                      <span className="font-bold">Role: </span>
                      {dataUserbyId?.user?.role}
                    </h1>
                  </div>
                  <div>
                    <h1>
                      {" "}
                      <span className="font-bold">Headline: </span>
                      {dataUserbyId?.headline}
                    </h1>
                    <h1>
                      {" "}
                      <span className="font-bold">Bio: </span>
                      {dataUserbyId?.bio}
                    </h1>
                    <h1>
                      {" "}
                      <span className="font-bold">Location: </span>
                      {dataUserbyId?.location}
                    </h1>
                  </div>
                </div>
              </div>
              <div className="ml-[20px] mb-[20px]">
                <div className="flex items-center gap-6">
                  <button
                    onClick={(event) => {
                      (dispatch(AddUserConnection(dataUserbyId?.id)),
                        event.stopPropagation(),
                        setOpen(true));
                    }}
                    className="cursor-pointer px-4 py-1.5 rounded-full bg-white border flex items-center gap-2"
                  >
                    <PersonAddIcon fontSize="small" />
                    Connect
                  </button>
                  <Button
                    onClick={handleMessage}
                    sx={{ borderRadius: "20px" }}
                    variant="contained"
                  >
                    Message
                  </Button>{" "}
                </div>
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
            </section>
          </div>

          <div className="w-[250px]   ">
            <div className="bg-[#0a2e57] w-[100%] rounded-2xl p-6 text-white flex flex-col gap-4">
              <div className="flex items-center gap-1 font-bold text-lg">
                <span>Linked</span>
                <span className="bg-white text-[#0a66c2] px-1 rounded text-sm font-bold">
                  in
                </span>
              </div>

              <button className="bg-[#0a66c2] w-fit px-4 py-1 rounded-full text-sm font-semibold">
                Explore jobs
              </button>

              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                alt=""
                className="w-full h-[100px] object-cover rounded-xl"
              />
            </div>
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4  mt-[20px]">
              {dataDe?.slice(0, 2).map((u:any) => {
                return (
                  <>
                    <div
                      onClick={() => {
                        navigate(`/layout/user/${u.id}`);
                      }}
                      className="flex flex-col  gap-3 w-[100%] mb-4 border-b border-gray-200 pb-4"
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
                        <button className="mt-1 w-24 rounded-full border border-gray-500 py-1 text-xs font-bold hover:bg-gray-100">
                          + Connect
                        </button>
                      </div>
                    </div>
                  </>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserInfo;
