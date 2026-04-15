import Image from "next/image";

const BrandComponent = ({ brand }: any) => {
  return (
    <>
      {brand === "capgold"
        ? "CAPGOLD"
        : brand === "prestige"
        ? "PRESTIGE"
        : "MSS"}{" "}
      {brand === "capgold" ? (
        <Image
          src={"/asset/icon/Vector.svg"}
          alt="Capgold Logo"
          width={24}
          height={24}
          style={{ marginLeft: "10px" }}
        />
      ) : brand === "prestige" ? (
        <Image
          src={"/asset/icon/logo.svg"}
          alt="Prestige Logo"
          width={24}
          height={24}
          style={{ marginLeft: "10px" }}
        />
      ) : null}
    </>
  );
};

export default BrandComponent;
