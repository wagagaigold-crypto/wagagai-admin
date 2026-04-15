"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import { Button, Stack } from "@mui/material";
import DataTable from "react-data-table-component";
import VisibilityIcon from "@mui/icons-material/Visibility";
import QrCode from "@mui/icons-material/QrCode";
import Edit from "@mui/icons-material/Edit";
import Delete from "@mui/icons-material/Delete";
import {
  CancelButtonWrapper,
  FilterButtonWrapper,
  IconButtonWrapper,
  ManageCertificateText,
  PopperBoxWrapper,
  PopperWrapper,
  SaveButtonWrapper,
  SearchInput,
  SearchInputWrapper,
} from "./style";
import Image from "next/image";
import SearchIcon from "@mui/icons-material/Search";
import EditCertificateModal from "@/src/components/ModalBody/EditCertificate";
import DeleteCertificateModal from "@/src/components/ModalBody/DeleteCertificate";
import GenerateQrModal from "@/src/components/ModalBody/GenerateQr";
import theme from "@/theme";
import {
  brandOptions,
  metalTypeOptions,
  purityOptions,
  statusOptions,
  weightOptions,
  yearOptions,
} from "@/src/constants/data";
import { Form, Formik } from "formik";
import SelectInput from "@/src/components/common/ui/selectInput";
import { FilterValidationSchema } from "@/src/constants/schema";
import ViewQr from "@/src/components/ModalBody/ViewQr";
import { api } from "@/src/services/axiosInstance";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import {
  getCertificates,
  deleteCertificates,
} from "@/src/services/apiDefinition";
import { debounce } from "lodash";
import { usePathname } from "next/navigation";

const initialValues = {
  metalType: "",
  yearOfProduction: "",
  weight: "",
  purity: "",
  brand: "",
  status: "",
};

const customStyles = {
  headCells: {
    style: {
      color: "#000000 !important",
      fontSize: "15px !important",
      fontFamily: "DIN Next, sans-serif",
      fontWeight: 400,
      opacity: "70%",
    },
  },
  rows: {
    style: {
      minHeight: "60px",
    },
  },
  cells: {
    style: {
      padding: "8px",
      fontSize: "16px",
      fontWeight: 600,
      lineHeight: "19.36px",
      fontFamily: theme?.typography?.body1?.fontFamily,
    },
  },
};

const ManageCertificatePage = () => {
  const pathname = usePathname();
  const [selectedRows, setSelectedRows]: any = React.useState<any[]>([]);
  const [mounted, setMounted] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState<string>("");
  const [editCertificate, setEditCertificate] = React.useState("a");
  const [anchorEl, setAnchorEl] = useState(null);
  const popperRef = useRef<HTMLDivElement>(null);
  const [keepMounted, setKeepMounted] = useState<boolean>(true);
  const [loading, setLoading] = useState(false);
  const [CertificatesList, setCertificatesList] = useState([]);
  const [clearSelected, setClearSelected] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const isAuthenticated = Cookies.get("wagagaiToken");
    if (!isAuthenticated) {
      router.replace("/");
    }
  }, []);

  const [state, setState] = useState<any>({
    currentPage: 1,
    totalData: "",
    pageSize: 10,
    search: "",
    filters: {
      metalType: "",
      manufactureYear: "",
      weight: "",
      purity: "",
      brand: "",
      status: ""
    },
  });
  const open = Boolean(anchorEl);

  const [modalView, setModalView] = useState({
    showEditModalView: false,
    showDeleteModalView: false,
    showGeneratedQrModalView: false,
    showQrModalView: false,
  });
  const RightAlignedHeader = ({ name }: { name: string }) => (
    <div style={{ textAlign: "center", width: "100%" }}>{name}</div>
  );

  const columns = [
    {
      name: "Serial No.",
      selector: (row: any) => row.serialNo.toUpperCase(),
      sortable: true,
      width: "200px",
    },
    {
      name: "Metal Type",
      selector: (row: any) =>
        row.metalType.charAt(0).toUpperCase() + row.metalType.slice(1),
      sortable: true,
      width: "150px",
    },
    {
      name: "Weight",
      selector: (row: any) => {
        const weight = row.weight.replace(/(\d+)([a-zA-Z]+)/, "$1 $2");
        return weight.replace(
          /([a-z])([a-z]*)/gi,
          (match: any) => match.charAt(0).toUpperCase() + match.slice(1)
        ); // Capitalizes unit (e.g., "kg" to "Kg")
      },
      sortable: true,
      width: "150px",
    },
    {
      name: "Purity",
      selector: (row: any) => row.purity,
      sortable: true,
      width: "150px",
    },
    {
      name: "Year",
      selector: (row: any) => row.manufactureYear,
      sortable: true,
      width: "150px",
    },
    {
      name: "Batch Number",
      selector: (row: any) => row.batchNo,
      sortable: true,
      width: "200px",
    },
    {
      name: "Status",
      cell: (row: any) => (
        <span
          style={{
            backgroundColor: row.status === "active" ? "#D4F5D4" : "#FBDDDD",
            color: row.status === "active" ? "green" : "red",
            padding: "6px 12px",
            borderRadius: "6px",
            fontWeight: 600,
            display: "inline-block",
            minWidth: "90px",
            textAlign: "center",
            textTransform: "capitalize",
          }}
        >
          {row.status}
        </span>
      ),
      sortable: true,
      // width: "180px",
    },
    // {
    //   name: "Brand",
    //   selector: (row: any) => row?.brand?.charAt(0)?.toUpperCase() + row?.brand?.slice(1),
    //   sortable: true,
    //   width: "150px",
    // },
    {
      // name: "Action",
      name: <RightAlignedHeader name="Action" />,
      cell: (row: any) => (
        <div style={{ textAlign: "right", width: "100%" }}>
          <IconButtonWrapper
            aria-label="QR code"
            onClick={() => {
              setSelectedRows(row);
              setModalView({ ...modalView, showQrModalView: true });
            }}
          >
            <VisibilityIcon sx={{ color: "#D4A017" }} />
          </IconButtonWrapper>
          <IconButtonWrapper
            aria-label="QR code"
            onClick={() => {
              setSelectedRows(row);
              setModalView({ ...modalView, showGeneratedQrModalView: true });
            }}
          >
            <QrCode sx={{ color: "#343434" }} />
          </IconButtonWrapper>
          <IconButtonWrapper
            aria-label="edit"
            onClick={() => {
              setEditCertificate(row);
              setModalView({ ...modalView, showEditModalView: true });
            }}
          >
            <Edit sx={{ color: "#D4A017" }} />
          </IconButtonWrapper>
          <IconButtonWrapper
            onClick={() => {
              setSelectedRows(row);
              setModalView({ ...modalView, showDeleteModalView: true });
            }}
            aria-label="delete"
          >
            <Delete sx={{ color: "#FF6A6A" }} />
          </IconButtonWrapper>
        </div>
      ),
      width: "250px",
    },
  ];

  const getCertificateList = async (
    page: number,
    limit: number,
    filters: any,
    search: string
  ) => {
    const payload: any = { page: page, limit: limit };
    if (
      filters.metalType ||
      filters.manufactureYear ||
      filters.purity ||
      filters.weight ||
      filters.brand ||
      filters.status
    ) {
      payload.filters = filters;
    }
    if (search) {
      payload.search = search;
    }
    try {
      setLoading(true);
      const response = await api.post<any>(getCertificates, payload);
      if (response?.success) {
        const { certificates, total } = response?.data;
        setCertificatesList(certificates || []);
        setState((prev: any) => ({ ...prev, totalData: total }));
        setLoading(false);
      } else {
        toast.error(response?.message || "Something went wrong!!");
        setLoading(false);
      }
    } catch (err: any) {
      console.error("Error is:", err);
      toast.error(err?.response?.data?.message || "Failed to getCertificates.");
      setLoading(false);
    }
  };

  useEffect(() => {
    getCertificateList(
      state?.currentPage,
      state?.pageSize,
      state?.filters,
      state?.search
    );
  }, [
    state?.currentPage,
    state?.pageSize,
    state?.filters?.metalType,
    state?.filters?.manufactureYear,
    state?.filters?.purity,
    state?.filters?.status,
    state?.filters?.weight,
    state?.filters?.brand,
    state?.search,
  ]);

  const deleteCertificate = async (serialNos: any) => {
    const payload: any = { serialNos: serialNos };
    try {
      setLoading(true);
      const response = await api.post<any>(deleteCertificates, payload);
      if (response?.success) {
        toast.success(response?.message);
        setModalView({
          ...modalView,
          showDeleteModalView: false,
        });
        setLoading(false);
        setSelectedRows([]);
        getCertificateList(
          state?.currentPage,
          state?.pageSize,
          state?.filters,
          state?.search
        );
      } else {
        toast.error(response?.message || "Something went wrong!!");
        setLoading(false);
      }
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message || "Failed to delete the certificates."
      );
      setLoading(false);
    }
  };

  const checkBox: any = (props: any) => {
    return (
      <input
        className="custom-checkbox "
        type="checkbox"
        data-kt-check-target="#kt_table_users"
        {...props}
      />
    );
  };

  const handleRowSelected = (state: any) => {
    setSelectedRows(state.selectedRows);
  };

  const handleDelete = () => {
    let serialNos = [];

    if (Array.isArray(selectedRows)) {
      serialNos = selectedRows.map((row) => row.serialNo);
    } else if (selectedRows && typeof selectedRows === "object") {
      serialNos.push(selectedRows.serialNo);
    }
    deleteCertificate(serialNos);
    setClearSelected(!clearSelected);
  };

  useEffect(() => {
    if (clearSelected) {
      setSelectedRows([]);
    }
  }, [clearSelected]);

  const handleClick = (event: any) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handlePageChange = (page: number) => {
    setState((prev: any) => ({ ...prev, currentPage: page }));
  };

  const handleRowsPerPageChange = (rowsPerPage: number) => {
    setState((prev: any) => ({
      ...prev,
      currentPage: 1,
      pageSize: rowsPerPage,
    }));
  };
  const handleFilter = (values: any) => {
    setState((prevState: any) => {
      const updatedFilters = {
        ...prevState.filters,
        metalType: values?.metalType || "",
        manufactureYear: values?.yearOfProduction || "",
        brand: values?.brand || "",
        weight: values?.weight || "",
        purity: values?.purity || "",
        status: values?.status || "",
      };

      return {
        ...prevState,
        filters: updatedFilters,
      };
    });
    setAnchorEl(null);
  };

  const handleResetFilters = () => {
    setState((prev: any) => ({
      ...prev,
      filters: { metalType: "", manufactureYear: "" },
    }));
    setAnchorEl(null);
  };

  const handleSearch = useCallback((val: string) => {
    setSearchValue(val);
    debounce((value: string) => {
      setState((prev: any) => ({
        ...prev,
        search: value,
      }));
    }, 500)(val);
  }, []);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const hasActiveFilters = Object.values(state.filters).some(
    (val) => val !== ""
  );

  console.log("hasActiveFilters", hasActiveFilters);

  return (
    <Box
      sx={{
        border: "1px solid #CED3DA",
        borderRadius: `${pathname === "/dashboard" ? 0 : "20px"}`,
        p: 2,
        width: "100%",
      }}
    >
      <DataTable
        progressPending={loading}
        columns={columns}
        data={CertificatesList}
        pagination={pathname === "/dashboard" ? false : true}
        paginationPerPage={state?.pageSize}
        paginationTotalRows={state?.totalData}
        paginationServer
        onChangeRowsPerPage={handleRowsPerPageChange}
        onChangePage={handlePageChange}
        paginationDefaultPage={state?.currentPage}
        clearSelectedRows={clearSelected}
        highlightOnHover
        responsive
        pointerOnHover
        fixedHeader
        fixedHeaderScrollHeight="670px"
        dense
        subHeader
        customStyles={customStyles}
        selectableRows
        onSelectedRowsChange={handleRowSelected}
        selectableRowsComponent={checkBox}
        paginationRowsPerPageOptions={[
          10, 15, 20, 25, 50, 60, 80, 100, 200, 300, 400, 600, 800, 1000,
        ]}
        subHeaderComponent={
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              padding: "0px !important",
              overflowX: "auto",
              marginBottom: "10px",
              // position: "relative",
            }}
          >
            
              <ManageCertificateText
                variant="body1"
                sx={{ whiteSpace: "nowrap", textOverflow: "ellipsis" }}
              >
                {
                  pathname === "/dashboard" ? "Latest Certificates" : `Manage Certificates (${state?.totalData})`
                 }
                
              </ManageCertificateText>
          

            <Box sx={{ display: "flex", alignItems: "center", justifyContent:"space-between" }}>
              <Stack direction="row" alignItems="center">
                {" "}
                <Box padding="1">
                  {selectedRows.length > 0 && (
                    <div
                      style={{
                        whiteSpace: "nowrap",
                        textOverflow: "ellipsis",
                        marginLeft: "10px",
                      }}
                    >{`${selectedRows.length} selected`}</div>
                  )}
                </Box>
                <Box padding="1">
                  {selectedRows.length > 0 && (
                    <Button
                      variant="outlined"
                      onClick={() => {
                        setModalView({
                          ...modalView,
                          showDeleteModalView: true,
                        });
                      }}
                      sx={{
                        marginLeft: 2,
                        marginRight: 2,
                        whiteSpace: "nowrap",
                        textOverflow: "ellipsis",
                      }}
                    >
                      Delete
                    </Button>
                  )}
                </Box>
              </Stack>
              <SearchInputWrapper
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                spacing={10}
                px={2}
                marginRight={2}
                sx={{
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                  minWidth: "250px",
                  margin: "0px 10px",
                }}
              >
                <SearchInput
                  type="text"
                  id="search"
                  name="search"
                  placeholder="Search here"
                  value={searchValue}
                  onChange={(e) => handleSearch(e.target.value)}
                  sx={{
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                  }}
                />
                <Stack alignItems="center">
                  <SearchIcon />
                </Stack>
              </SearchInputWrapper>
              <FilterButtonWrapper
                variant="outlined"
                onClick={handleClick}
                // sx={{
                //   marginRight: 2,
                //   whiteSpace: "nowrap",
                //   textOverflow: "ellipsis",
                // }}
                sx={{
                  marginRight: 2,
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                  backgroundColor: hasActiveFilters ? "#D4A017" : "transparent", // gold highlight if active
                  color: hasActiveFilters ? "#fff" : "inherit", // text color white when active
                  borderColor: hasActiveFilters ? "#D4A017" : undefined,
                  "&:hover": {
                    backgroundColor: hasActiveFilters ? "#D4A017" : undefined,
                  },
                  "& img": {
                    filter: hasActiveFilters
                      ? "brightness(0) invert(1)"
                      : "none", // <-- make white
                  },
                }}
                startIcon={
                  <Image
                    src={"/asset/icon/filter.svg"}
                    alt="Logout"
                    width={24}
                    height={24}
                    style={{ marginRight: "16px" }}
                  />
                }
              >
                <Box className="separator" />
                Filter
              </FilterButtonWrapper>
            </Box>

            <PopperWrapper
              id={"simple-popper"}
              open={open}
              anchorEl={anchorEl}
              ref={popperRef}
              keepMounted={keepMounted}
            >
              <PopperBoxWrapper>
                <Formik
                  initialValues={initialValues}
                  validationSchema={FilterValidationSchema}
                  onSubmit={handleFilter}
                >
                  {({ setFieldValue, values }) => (
                    <Form>
                      <ManageCertificateText variant="body1" mb={2}>
                        Filters{" "}
                      </ManageCertificateText>

                      <Stack spacing={1}>
                        {/* Metal Type Select */}
                        <SelectInput
                          name="metalType"
                          label="Metal Type"
                          options={metalTypeOptions}
                          placeholder="Select Metal Type"
                          defaultValue={
                            values.metalType ? [values.metalType] : []
                          }
                          setValue={setFieldValue}
                          sx={{ width: "100%" }}
                        />
                        {/* Year of Production Select */}
                        <SelectInput
                          name="yearOfProduction"
                          label="Year of Production"
                          options={yearOptions}
                          placeholder="Select Year"
                          defaultValue={
                            values.yearOfProduction
                              ? [values.yearOfProduction]
                              : []
                          }
                          setValue={setFieldValue}
                          sx={{ width: "100%" }}
                        />

                        {/* Weight */}
                        <SelectInput
                          name="weight"
                          label="Weight"
                          options={weightOptions}
                          placeholder="Select Weight"
                          defaultValue={values.weight ? [values.weight] : []}
                          setValue={setFieldValue}
                          sx={{ width: "100%" }}
                        />
                        {/*Purity */}
                        <SelectInput
                          name="purity"
                          label="Purity"
                          options={purityOptions}
                          placeholder="Select Purity"
                          defaultValue={values.purity ? [values.purity] : []}
                          setValue={setFieldValue}
                          sx={{ width: "100%" }}
                        />
                        {/*Status */}
                        <SelectInput
                          name="status"
                          label="Status"
                          options={statusOptions}
                          placeholder="Select Status"
                          defaultValue={values.status ? [values.status] : []}
                          setValue={setFieldValue}
                          sx={{ width: "100%" }}
                        />

                        <Stack
                          direction="row"
                          justifyContent="end"
                          sx={{ marginTop: "20px !important" }}
                        >
                          <CancelButtonWrapper
                            type="reset"
                            variant="outlined"
                            onClick={handleResetFilters}
                          >
                            Reset
                          </CancelButtonWrapper>

                          <SaveButtonWrapper
                            type="submit"
                            variant="contained"
                            disabled={
                              !(
                                values.metalType ||
                                values.yearOfProduction ||
                                values.weight ||
                                values.purity ||
                                values.status ||
                                values.brand
                              )
                            }
                            sx={{
                              opacity:
                                values.metalType ||
                                values.yearOfProduction ||
                                values.weight ||
                                values.purity ||
                                values.status ||
                                values.brand
                                  ? 1
                                  : 0.5,
                              cursor:
                                values.metalType ||
                                values.yearOfProduction ||
                                values.weight ||
                                values.purity ||
                                values.status ||
                                values.brand
                                  ? "pointer"
                                  : "not-allowed",
                            }}
                          >
                            Apply
                          </SaveButtonWrapper>
                        </Stack>
                      </Stack>
                    </Form>
                  )}
                </Formik>
              </PopperBoxWrapper>
            </PopperWrapper>
          </Box>
        }
      />
      {modalView?.showEditModalView && (
        <EditCertificateModal
          open={modalView?.showEditModalView}
          onClose={() => {
            setModalView({
              ...modalView,
              showEditModalView: false,
            });
          }}
          certificate={editCertificate}
        />
      )}

      {modalView?.showDeleteModalView && (
        <DeleteCertificateModal
          open={modalView?.showDeleteModalView}
          onClose={() => {
            setModalView({
              ...modalView,
              showDeleteModalView: false,
            });
          }}
          onDelete={handleDelete}
          loading={loading}
        />
      )}

      {modalView?.showGeneratedQrModalView && (
        <GenerateQrModal
          open={modalView?.showGeneratedQrModalView}
          onClose={() => {
            setModalView({
              ...modalView,
              showGeneratedQrModalView: false,
            });
          }}
          qrData={encodeURIComponent(selectedRows?.serialNo as any)}
        />
      )}

      {modalView?.showQrModalView && (
        <ViewQr
          open={modalView?.showQrModalView}
          onClose={() => {
            setModalView({
              ...modalView,
              showQrModalView: false,
            });
          }}
          qrData={selectedRows}
        />
      )}
    </Box>
  );
};

export default ManageCertificatePage;
