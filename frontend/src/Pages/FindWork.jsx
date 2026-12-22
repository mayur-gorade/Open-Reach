
import { useNavigate } from "react-router-dom";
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
    CircularProgress
} from "@mui/material";

import CodeIcon from "@mui/icons-material/Code";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import WorkIcon from "@mui/icons-material/Work";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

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

export default function FindWork() {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch jobs from backend
    useEffect(() => {

        api.get("/jobs/findjob")
            .then((response) => {

                console.log("JOBS:", response.data);
                setJobs(response.data);

            })
            .catch((error) => {

                console.log("ERROR:", error);

            })
            .finally(() => {

                setLoading(false);

            });

    }, []);

    // Loading
    if (loading) {
        return (
            <Box sx={{
                display: "flex",
                justifyContent: "center",
                mt: 8
            }}>
                <CircularProgress sx={{ color: colors.primary }} />
            </Box>
        );
    }

    return (

        <Box sx={{
            minHeight: "100vh",
            backgroundColor: colors.background,
            padding: { xs: 2, md: 4 }
        }}>

            {/* Page heading */}
            <Box sx={{ mb: 4 }}>

                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 800,
                        color: colors.text
                    }}
                >
                    Find Work
                </Typography>

                <Typography sx={{
                    color: colors.secondary,
                    mt: 1
                }}>
                    Explore opportunities and find projects that match your skills.
                </Typography>

            </Box>

            {/* Job count */}
            <Typography sx={{
                fontWeight: 700,
                color: colors.text,
                mb: 2
            }}>
                {jobs.length} Jobs Available
            </Typography>

            {/* Job cards */}
            <Stack spacing={2.5}>

                {jobs.map((job) => (

                    <Card
                        key={job.id}
                        elevation={0}
                        sx={{
                            backgroundColor: colors.white,
                            border: "1px solid #E2EFF1",
                            borderRadius: 3,
                            boxShadow: "0 3px 12px rgba(8,127,140,0.07)",
                            transition: "0.25s",

                            "&:hover": {
                                borderColor: colors.primary,
                                boxShadow: "0 7px 20px rgba(8,127,140,0.13)",
                                transform: "translateY(-3px)"
                            }
                        }}
                    >

                        <CardContent sx={{
                            p: { xs: 2, md: 3 },
                            "&:last-child": { pb: 3 }
                        }}>

                            <Stack
                                direction={{ xs: "column", md: "row" }}
                                spacing={3}
                            >

                                {/* LEFT SECTION */}
                                <Box sx={{ flex: 1 }}>

                                    <Stack
                                        direction="row"
                                        spacing={2}
                                        alignItems="center"
                                    >

                                        {/* Job icon */}
                                        <Box sx={{
                                            width: 58,
                                            height: 58,
                                            borderRadius: 2.5,
                                            backgroundColor: colors.soft,
                                            color: colors.primaryDark,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0
                                        }}>
                                            <CodeIcon sx={{ fontSize: 32 }} />
                                        </Box>

                                        {/* Job title */}
                                        <Box>

                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    fontWeight: 800,
                                                    color: colors.text
                                                }}
                                            >
                                                {job.title}
                                            </Typography>

                                            <Chip
                                                label={job.jobType}
                                                size="small"
                                                sx={{
                                                    mt: 0.7,
                                                    backgroundColor: "#FFF0E8",
                                                    color: "#D95B2B",
                                                    fontWeight: 700
                                                }}
                                            />

                                        </Box>

                                    </Stack>

                                    {/* Description */}
                                    <Typography sx={{
                                        color: colors.secondary,
                                        mt: 2,
                                        lineHeight: 1.7
                                    }}>
                                        {job.description}
                                    </Typography>

                                    {/* Skills */}
                                    <Typography sx={{
                                        mt: 2,
                                        mb: 1,
                                        fontWeight: 700,
                                        color: colors.text,
                                        fontSize: 14
                                    }}>
                                        Required Skills
                                    </Typography>

                                    <Stack
                                        direction="row"
                                        flexWrap="wrap"
                                        gap={1}
                                    >

                                        {String(job.skills || "")
                                            .split(",")
                                            .filter(skill => skill.trim())
                                            .map((skill, index) => (

                                                <Chip
                                                    key={index}
                                                    label={skill.trim()}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: colors.soft,
                                                        color: colors.primaryDark,
                                                        fontWeight: 600
                                                    }}
                                                />

                                            ))}

                                    </Stack>

                                </Box>

                                {/* RIGHT SECTION */}
                                <Box sx={{
                                    minWidth: { xs: "100%", md: 270 },
                                    borderLeft: {
                                        xs: "none",
                                        md: "1px solid #E2EFF1"
                                    },
                                    borderTop: {
                                        xs: "1px solid #E2EFF1",
                                        md: "none"
                                    },
                                    pl: { xs: 0, md: 3 },
                                    pt: { xs: 2, md: 0 },
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    gap: 2
                                }}>

                                    {/* Budget */}
                                    <Box>

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            alignItems="center"
                                        >
                                            <AccountBalanceWalletOutlinedIcon
                                                sx={{ color: colors.primary }}
                                            />

                                            <Typography
                                                variant="body2"
                                                color={colors.secondary}
                                            >
                                                Project Budget
                                            </Typography>
                                        </Stack>

                                        <Typography
                                            variant="h5"
                                            sx={{
                                                fontWeight: 800,
                                                color: colors.primaryDark,
                                                mt: 0.5
                                            }}
                                        >
                                            ₹{job.budget}
                                        </Typography>

                                    </Box>

                                    <Divider sx={{ borderColor: "#E2EFF1" }} />

                                    {/* Category and experience */}
                                    <Stack spacing={1.5}>

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            alignItems="center"
                                        >
                                            <WorkIcon
                                                sx={{ color: colors.primary }}
                                            />

                                            <Box>
                                                <Typography
                                                    variant="caption"
                                                    color={colors.secondary}
                                                >
                                                    Category
                                                </Typography>

                                                <Typography
                                                    fontWeight={700}
                                                    color={colors.text}
                                                >
                                                    {job.category}
                                                </Typography>
                                            </Box>
                                        </Stack>

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            alignItems="center"
                                        >
                                            <BarChartOutlinedIcon
                                                sx={{ color: colors.primary }}
                                            />

                                            <Box>
                                                <Typography
                                                    variant="caption"
                                                    color={colors.secondary}
                                                >
                                                    Experience
                                                </Typography>

                                                <Typography
                                                    fontWeight={700}
                                                    color={colors.text}
                                                >
                                                    {job.experience || "Not specified"}
                                                </Typography>
                                            </Box>
                                        </Stack>

                                    </Stack>

                                    {/* View job button */}
                                    <Button
                                        variant="contained"
                                        fullWidth
                                        endIcon={<ArrowForwardIcon />}
                                        onClick={() => navigate(`/job/${job.id}`)}
                                        sx={{
                                            mt: 1,
                                            py: 1.2,
                                            borderRadius: 2,
                                            backgroundColor: colors.primaryDark,
                                            fontWeight: 700,
                                            textTransform: "none",
                                            fontSize: 15,

                                            "&:hover": {
                                                backgroundColor: colors.primary
                                            }
                                        }}
                                    >
                                        View Job
                                    </Button>

                                </Box>

                            </Stack>

                        </CardContent>

                    </Card>

                ))}

            </Stack>

            {/* No jobs */}
            {jobs.length === 0 && (

                <Box sx={{
                    textAlign: "center",
                    py: 8
                }}>

                    <Typography
                        variant="h6"
                        sx={{ color: colors.secondary }}
                    >
                        No jobs available right now.
                    </Typography>

                </Box>

            )}

        </Box>

    );

}