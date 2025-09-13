import React from "react";
import { Dropdown, DropdownToggle, Badge } from "reactstrap";
import { ThemeContext, themes } from "contexts/ThemeContext";
import { buttonColors } from "contexts/ButtonColorContext";

function FixedPlugin2(props) {
  const [dropDownIsOpen, setdropDownIsOpen] = React.useState(false);
  const handleClick = () => {
    setdropDownIsOpen(!dropDownIsOpen);
  };

  return (
    <div className="fixed-plugin">
      <Dropdown isOpen={dropDownIsOpen} toggle={handleClick}>
        <DropdownToggle tag="div">
          <i className="fa fa-cog fa-2x" />
        </DropdownToggle>

        <ul className="dropdown-menu show">
          <li className="header-title">BUTTON COLORS</li>
          <li className="adjustments-line">
            <div className="badge-colors text-center">
              <Badge
                color="primary"
                className={props.bgcolor === buttonColors.primary ? "active" : ""}
                onClick={() => {
                  props.handleBgClick(buttonColors.primary);
                }}
              />
              <Badge
                color="warning"
                className={props.bgcolor === buttonColors.warning ? "active" : ""}
                onClick={() => {
                  props.handleBgClick(buttonColors.warning);
                }}
              />
              <Badge
                color="success"
                className={props.bgcolor === buttonColors.success ? "active" : ""}
                onClick={() => {
                  props.handleBgClick(buttonColors.success);
                }}
              />

            </div>
          </li>
          <li className="adjustments-line text-center color-change">
            <ThemeContext.Consumer>
              {({ changeTheme }) => (
                <>
                  <span className="color-label">LIGHT MODE</span>{" "}
                  <Badge
                    className="light-badge mr-2"
                    onClick={() => changeTheme(themes.light)}
                  />{" "}
                  <Badge
                    className="dark-badge ml-2"
                    onClick={() => changeTheme(themes.dark)}
                  />{" "}
                  <span className="color-label">DARK MODE</span>{" "}
                </>
              )}
            </ThemeContext.Consumer>
          </li>
        </ul>
      </Dropdown>
    </div>
  );
}

export default FixedPlugin2;