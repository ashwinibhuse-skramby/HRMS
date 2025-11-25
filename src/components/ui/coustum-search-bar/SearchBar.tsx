"use client";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import styles from "./SearchBar.module.css";

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClick?: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search",
  value,
  onChange,
  onClick,
}) => {
  return (
    <div className={`${styles.searchBox} d-flex align-items-center`}>
      <SearchIcon className={styles.searchIcon} />
      <input
        type="text"
        className={`form-control ${styles.searchInput}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onClick = {onClick}
      />
    </div>
  );
};

export default SearchBar;
