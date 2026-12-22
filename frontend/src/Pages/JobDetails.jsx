
import { useParams , useNavigate} from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";

import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
    Chip,
    Stack,
    Divider,
    CircularProgress,
    Alert
} from "@mui/material";

import WorkIcon from "@mui/icons-material/Work";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import CodeIcon from "@mui/icons-material/Code";

const colors = {
    primary: "#00AFC1",
    primaryDark: "#087F8C",
    accent: "#19D3E6",
    text: "#0B1F2A",
    background: "#F3FCFD",
    white: "#FFFFFF",
    soft: "#D9F5F7",
    secondary: "#607782",
    coral: "#FF8A5B"
};

export default function JobDetails() {
    const navigate = useNavigate();

    const { id } = useParams();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [applied , setApplied]=useState(false);
    const [load , setload]= useState(false);
    const [message , setMessage]=useState("");
    const[messageType, setMessageType]=useState("");

    const handleApply = async ()=>{
            setload(true);

            try{
              const response = await api.post("/application/apply",{jobId:Number(id)});
              setApplied(true);
              setMessage("Application submitted successfully");
              setMessageType("success");
            }catch(error){
                if (error.response?.status === 401) {
                        navigate("/login");
                        setMessage(error.response.data)
                        setMessageType("error")
                        return;
                    }
                if(error.response?.status===409){
                     setMessage(error.response.data);
                     setMessageType("error")
                     return;
                    }
               setMessage(error.response?.data?.message || "something went wrong");
               setMessageType("error");

                }finally{
                    setload(false)
                    }
        }


    // Fetch selected job from backend
    useEffect(() => {

        const fetchJob = async () => {

            try {

                const response = await api.get(`/jobs/job/${id}`);

                console.log("JOB DETAILS:", response.data);

                setJob(response.data);

            } catch (error) {

                console.log("ERROR:", error);
                setError("Unable to load job details.");

            } finally {

                setLoading(false);

            }
        };

        fetchJob();

    }, [id]);


    // Loading
    if (loading) {
        return (
            <Box sx={{
                display: "flex",
                justifyContent: "center",
                mt: 10
            }}>
                <CircularProgress sx={{ color: colors.primary }} />
            </Box>
        );
    }

    // Error
    if (error || !job) {
        return (
            <Box sx={{ p: 4 }}>
                <Typography color="error">
                    {error || "Job not found."}
                </Typography>
            </Box>
        );
    }

    // Convert skills into array
    const skills = Array.isArray(job.skills)
        ? job.skills
        : String(job.skills || "")
            .split(",")
            .filter(skill => skill.trim() !== "");

    return (

        <Box sx={{
            minHeight: "100vh",
            backgroundColor: colors.background,
            p: { xs: 2, md: 5 }
        }}>

            <Box sx={{
                maxWidth: 1100,
                margin: "auto"
            }}>

                {/* Main Job Card */}
                <Card
                    elevation={0}
                    sx={{
                        borderRadius: 4,
                        backgroundColor: colors.white,
                        border: "1px solid #E0EFF1",
                        boxShadow: "0 5px 22px rgba(8,127,140,0.08)",
                        overflow: "hidden"
                    }}
                >

                    {/* Top Accent */}
                    <Box sx={{
                        height: 7,
                        backgroundColor: colors.primary
                    }} />

                    <CardContent sx={{
                        p: { xs: 2.5, md: 4 },
                        "&:last-child": { pb: 4 }
                    }}>

                        {/* Job Header */}
                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            justifyContent="space-between"
                            alignItems={{ xs: "flex-start", sm: "center" }}
                            spacing={2}
                        >

                            <Box sx={{ flex: 1 }}>

                                <Typography
                                    variant="h4"
                                    sx={{
                                        fontWeight: 800,
                                        color: colors.text,
                                        fontSize: {
                                            xs: 25,
                                            md: 34
                                        }
                                    }}
                                >
                                    {job.title}
                                </Typography>

                                <Stack
                                    direction="row"
                                    spacing={1}
                                    flexWrap="wrap"
                                    useFlexGap
                                    sx={{ mt: 2 }}
                                >

                                    <Chip
                                        icon={<WorkIcon />}
                                        label={job.category}
                                        sx={{
                                            backgroundColor: colors.soft,
                                            color: colors.primaryDark,
                                            fontWeight: 700
                                        }}
                                    />

                                    <Chip
                                        label={job.jobType}
                                        sx={{
                                            backgroundColor: "#FFF0E8",
                                            color: "#D96A3D",
                                            fontWeight: 700
                                        }}
                                    />

                                </Stack>

                            </Box>

                            {/* Budget */}
                            <Box sx={{
                                backgroundColor: colors.soft,
                                borderRadius: 3,
                                p: 2,
                                minWidth: 150
                            }}>

                                <Typography
                                    variant="body2"
                                    sx={{ color: colors.secondary }}
                                >
                                    Project Budget
                                </Typography>

                                <Typography
                                    variant="h4"
                                    sx={{
                                        fontWeight: 800,
                                        color: colors.primaryDark
                                    }}
                                >
                                    ₹{job.budget}
                                </Typography>

                            </Box>

                        </Stack>

                        <Divider sx={{
                            my: 4,
                            borderColor: "#E0EFF1"
                        }} />

                        {/* Project Description */}
                        <Box>

                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 800,
                                    color: colors.text,
                                    mb: 1.5
                                }}
                            >
                                About the Project
                            </Typography>

                            <Typography
                                sx={{
                                    color: colors.secondary,
                                    lineHeight: 1.9,
                                    fontSize: 16
                                }}
                            >
                                {job.description}
                            </Typography>

                        </Box>

                        {/* Required Skills */}
                        <Box sx={{ mt: 4 }}>

                            <Stack
                                direction="row"
                                spacing={1}
                                alignItems="center"
                                sx={{ mb: 2 }}
                            >

                                <CodeIcon sx={{
                                    color: colors.primaryDark
                                }} />

                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 800,
                                        color: colors.text
                                    }}
                                >
                                    Required Skills
                                </Typography>

                            </Stack>

                            <Stack
                                direction="row"
                                flexWrap="wrap"
                                gap={1.5}
                            >

                                {skills.map((skill, index) => (

                                    <Chip
                                        key={index}
                                        label={String(skill).trim()}
                                        sx={{
                                            backgroundColor: colors.soft,
                                            color: colors.primaryDark,
                                            fontWeight: 700,
                                            borderRadius: 2,
                                            px: 1,
                                            py: 2.5
                                        }}
                                    />

                                ))}

                            </Stack>

                        </Box>

                        <Divider sx={{
                            my: 4,
                            borderColor: "#E0EFF1"
                        }} />

                        {/* Job Information */}
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 800,
                                color: colors.text,
                                mb: 3
                            }}
                        >
                            Job Information
                        </Typography>

                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            spacing={2}
                        >

                            {/* Budget */}
                            <Box sx={{
                                flex: 1,
                                backgroundColor: colors.background,
                                borderRadius: 3,
                                p: 2
                            }}>

                                <AccountBalanceWalletOutlinedIcon
                                    sx={{
                                        color: colors.primary,
                                        fontSize: 30
                                    }}
                                />

                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: colors.secondary,
                                        mt: 1
                                    }}
                                >
                                    Budget
                                </Typography>

                                <Typography
                                    fontWeight={800}
                                    color={colors.text}
                                >
                                    ₹{job.budget}
                                </Typography>

                            </Box>

                            {/* Category */}
                            <Box sx={{
                                flex: 1,
                                backgroundColor: colors.background,
                                borderRadius: 3,
                                p: 2
                            }}>

                                <WorkIcon sx={{
                                    color: colors.primary,
                                    fontSize: 30
                                }} />

                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: colors.secondary,
                                        mt: 1
                                    }}
                                >
                                    Category
                                </Typography>

                                <Typography
                                    fontWeight={800}
                                    color={colors.text}
                                >
                                    {job.category}
                                </Typography>

                            </Box>

                            {/* Experience */}
                            <Box sx={{
                                flex: 1,
                                backgroundColor: colors.background,
                                borderRadius: 3,
                                p: 2
                            }}>

                                <BarChartOutlinedIcon sx={{
                                    color: colors.primary,
                                    fontSize: 30
                                }} />

                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: colors.secondary,
                                        mt: 1
                                    }}
                                >
                                    Experience
                                </Typography>

                                <Typography
                                    fontWeight={800}
                                    color={colors.text}
                                >
                                    {job.experience || "Not specified"}
                                </Typography>

                            </Box>

                        </Stack>

                        {message && (
                            <Alert severity ={messageType}>
                                {message}
                            </Alert>
                            )}

                        {/* Apply Button */}
                        <Box sx={{ mt: 4 }}>
                            {applied ?

                            (
                              <Button
                                 variant="contained"
                                 size="large"
                                 fullWidth
                                 disabled={applied}
                                 startIcon={<CheckCircleIcon/>}
                                 sx={{
                                      py:1.6,
                                      borderRadius:2.5,
                                      backgroundColor:colors.primaryDark,
                                      fontWeight:800,
                                      fontSize:16,
                                      textTransform:"none",
                                      "&:hover" : {
                                          color:colors.primary}
                                     }}>

                                     Applied

                                 </Button>
                            ):

                            (<Button
                                variant="contained"
                                size="large"
                                fullWidth
                                onClick={handleApply}
                                disabled={load}
                                sx={{
                                    py: 1.6,
                                    borderRadius: 2.5,
                                    backgroundColor: colors.primaryDark,
                                    fontWeight: 800,
                                    fontSize: 16,
                                    textTransform: "none",

                                    "&:hover": {
                                        backgroundColor: colors.primary
                                    }
                                }}
                            >

                                {load? (<Stack direction="row" spacing={1} alignItems="center">
                                        <span>Applying</span>
                                        <CircularProgress size={20} color="inherit"/>
                                        </Stack>
                                    ):("Apply Now")
                                }

                             </Button>)
                          }
                        </Box>

                    </CardContent>

                </Card>

            </Box>

        </Box>

    );

}