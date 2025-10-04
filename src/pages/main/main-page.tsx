import { MainPageButton } from "../../features/main/components";

export const MainPage = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center", // gorizontal markaz
        alignItems: "center", // vertikal markaz
        marginTop: "-16%",
      }}
    >
      <MainPageButton />
    </div>
  );
};
