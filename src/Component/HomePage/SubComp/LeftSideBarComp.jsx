import { NavLink } from "react-router-dom";
import sidebarItems from "../../../ConstDataObject/HomePage/LeftSideBarComp/LeftSidebarComp.json";
import "../Style/LeftSideBarComp.css";
import { useState } from "react";
import LeftSideBarSubComp from "./LeftSideBarSubComp";
import { useGlobleFun } from "../../../Hooks/useGlobleFun";

export default function LeftSideBarComp({ navigateToProfile, loggedUserId,
  totalFbUsers, homeLeftSidebarCloseOPen, closeSidebar }) {

  const [seeMore, setSeeMore] = useState(true);



  const eventsIndex = sidebarItems.findIndex(item => item.name == "Chat with AIs");

  const { arrayBeforeIndex, arrayAfterIndex } = useGlobleFun(sidebarItems, eventsIndex);

  const isHideShow = () => {
    setSeeMore(!seeMore)
  }

  const loggedUserDetails = totalFbUsers.filter((singleUser) => singleUser.userId == loggedUserId)?.[0]

  return (

    <div className={`left-sidebar-wrapper ${closeSidebar ? "show" : ""}`}>


      <div className="cross-box">

        <button className="cross-btn" onClick={() => homeLeftSidebarCloseOPen('closeSideBar')}>
          ×
        </button>

      </div>

      <div className="left-sidebar">

        {arrayBeforeIndex.map((item, index) =>
          <LeftSideBarSubComp
            navigateToProfile={navigateToProfile}
            index={index}
            item={item}
            loggedUserDetails={loggedUserDetails}
            loggedUserId={loggedUserId}
          />
        )
        }

        {seeMore ?
          <a className="sidebar_item_1" onClick={isHideShow}>
            <i className="fa-solid fa-angles-down"></i>
            <span className="sidebar_item_1">see more</span>
          </a>
          :
          <>
            {arrayAfterIndex.map((item, index) =>
              <LeftSideBarSubComp
                navigateToProfile={navigateToProfile}
                index={index}
                item={item}
                loggedUserDetails={loggedUserDetails}
                loggedUserId={loggedUserId}
              />
            )
            }

            <a className="sidebar_item_1" onClick={isHideShow}>
              <i className="fa-solid fa-angles-up"></i>
              <span className="sidebar_item_1">see less</span>
            </a>
          </>
        }

      </div>
    </div>
  );
}
