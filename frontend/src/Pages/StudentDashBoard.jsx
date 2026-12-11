import { useState ,useEffect} from "react";
import { useNavigate } from "react-router-dom";
import api from "../api"

import {
    Box,
    Drawer,
    AppBar,
    Toolbar,
    Typography,
    Button,
    Avatar,
    IconButton,
    Card,
    CardContent,
    Chip,
    Divider,
    LinearProgress,
    CircularProgress,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from '@mui/icons-material/Home';
import DashboardIcon from "@mui/icons-material/Dashboard";
import WorkOutlineIcon from "@mui/icons-material/WorkOutlineOutlined";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import SchoolIcon from "@mui/icons-material/School";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import EditIcon from "@mui/icons-material/Edit";


function StudentDashBoard() {

    const navigate = useNavigate();

    const [student, setStudent] = useState(null);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState("");

       useEffect(()=>{
            const fetchStudent= async () =>{
              try {
                  const response = await api.get("/api/student-profiles/me");
                   setStudent(response.data);
                  }catch(error){
                      console.error(error);
                       setError("Unable to load student profile");
                  }finally{
                    setLoading(false);
                  }
           };

          fetchStudent();


      } ,[])

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const sidebarWidth = 250;



//     // Temporary student data
//     const student = {
//            fullName: "Mayur Gorade",
//         course: "BE Information Technology",
//         college: "JSPM BSIOTR",
//         year: "Final Year",
//         skills: ["Java", "Spring Boot", "React", "JavaScript"],
//         bio: "I am an IT student interested in web development and building real-world applications.",
//         github: "https://github.com/",
//         portfolio: "https://example.com"
//     };


    // Sidebar navigation items
    const navigationItems = [
        {
            label:"Home",
            icon:<HomeIcon/>,
            path:"/"


         },
        {
            label: "Dashboard",
            icon: <DashboardIcon />,
            path: "/student-dashboard"
        },
        {
            label: "Find Opportunities",
            icon: <WorkOutlineIcon />,
            path: "/find-work"
        },
        {
            label: "My Applications",
            icon: <AssignmentIcon />,
            path: "/my-applications"
        },
        {
            label: "My Profile",
            icon: <PersonIcon />,
            path: "/api/student-profiles"
        }
    ];


    // Navigate to another page
    const handleNavigation = (path) => {
        navigate(path);
        setMobileMenuOpen(false);
    };


    // Logout
    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("userId");

        navigate("/login");
    };


    // Sidebar
    const SidebarContent = () => {

        return (

            <Box sx={{ p: 3 }}>

              <Box
                sx={{
                    display:"flex",
                    cursor: "pointer",
                    }}

              >
                <img src="/log.PNG"
                                  style={{
                                       width: "50px",
                                       height: "40px",
                                       objectFit:"contain",
                                      }}
                                />

                                <Typography
                                    variant="h5"
                                    sx={{
                                        color: "#087F8C",
                                        fontWeight: "bold",
                                        mb: 4
                                    }}
                                >
                                    OpenReach
                                </Typography>

                </Box>


                {navigationItems.map((item) => (

                    <Button
                        key={item.label}
                        onClick={() => handleNavigation(item.path)}
                        startIcon={item.icon}
                        fullWidth
                        sx={{
                            justifyContent: "flex-start",
                            mb: 1,
                            py: 1.5,
                            color: "#0B1F2A",
                            borderRadius: 2,

                            "&:hover": {
                                backgroundColor: "#D9F5F7"
                            }
                        }}
                    >
                        {item.label}
                    </Button>

                ))}


                <Divider sx={{ my: 3}} />


                <Button
                    variant="contained"
                    fullWidth
                    onClick={() => handleNavigation("/find-work")}
                    sx={{
                        backgroundColor: "#087F8C",

                        "&:hover": {
                            backgroundColor: "#065F69"
                        }
                    }}
                >
                    Explore Jobs
                </Button>


                <Button
                    startIcon={<LogoutIcon />}
                    fullWidth
                    onClick={handleLogout}
                    sx={{
                        mt: 3,
                        color: "red",
                        justifyContent: "flex-start"
                    }}
                >
                    Logout
                </Button>

            </Box>

        );
    };

   if(loading){
          <CircularProgress size={24} sx={{ color: "#FFFFFF" }} />
       }

   else if(error){
        console.log(error)
       }else{

    return (

        <Box
            sx={{
                backgroundColor: "#F3FCFD",
                minHeight: "100vh"
            }}
        >


            {/* Desktop Sidebar */}

            <Drawer
                variant="permanent"
                sx={{
                    display: {
                        xs: "none",
                        md: "block"
                    },

                    "& .MuiDrawer-paper": {
                        width: sidebarWidth,
                        boxSizing: "border-box",
                        backgroundColor: "#FFFFFF"
                    }
                }}
            >
                <SidebarContent />
            </Drawer>



            {/* Mobile Sidebar */}

            <Drawer
                variant="temporary"
                open={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
                sx={{
                    display: {
                        xs: "block",
                        md: "none"
                    },

                    "& .MuiDrawer-paper": {
                        width: sidebarWidth,
                        backgroundColor: "#FFFFFF"
                    }
                }}
            >
                <SidebarContent />
            </Drawer>



            {/* Header */}

            <AppBar
                position="static"
                sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#0B1F2A",
                    boxShadow: 1,

                    ml: {
                        md: `${sidebarWidth}px`
                    },

                    width: {
                        md: `calc(100% - ${sidebarWidth}px)`
                    }
                }}
            >

                <Toolbar>


                    {/* Mobile Menu Button */}

                    <IconButton
                        onClick={() => setMobileMenuOpen(true)}
                        sx={{
                            display: {
                                xs: "flex",
                                md: "none"
                            },
                            mr: 2
                        }}
                    >
                        <MenuIcon />
                    </IconButton>


                    <Typography variant="h6">
                        Student Dashboard
                    </Typography>


                    <Box sx={{ flexGrow: 1 }} />


                    <Typography sx={{ mr: 2 }}>
                        {student.fullName}
                    </Typography>


                    <Avatar
                        sx={{
                            backgroundColor: "#087F8C"
                        }}
                    >
                        {student.fullName.charAt(0)}
                    </Avatar>

                </Toolbar>

            </AppBar>



            {/* Main Dashboard Content */}

            <Box
                sx={{
                    ml: {
                        md: `${sidebarWidth}px`
                    },

                    p: {
                        xs: 2,
                        md: 4
                    }
                }}
            >


                {/* Welcome Section */}

                <Box
                    sx={{
                        background: "linear-gradient(135deg, #087F8C, #19D3E6)",
                        color: "white",
                        borderRadius: 3,
                        p: {
                            xs: 3,
                            md: 4
                        },
                        mb: 3
                    }}
                >

                    <Typography
                        variant="h4"
                        fontWeight="bold"
                    >
                        Welcome back, {student.fullName}!
                    </Typography>


                    <Typography sx={{ mt: 1 }}>
                        Ready to discover your next opportunity?
                    </Typography>


                    <Button
                        variant="contained"
                        onClick={() => navigate("/find-work")}
                        sx={{
                            mt: 3,
                            backgroundColor: "white",
                            color: "#087F8C",

                            "&:hover": {
                                backgroundColor: "#EAF7F8"
                            }
                        }}
                    >
                        Find Opportunities
                    </Button>

                </Box>



                {/* Profile Overview */}

                <Card sx={{ mb: 3, borderRadius: 3 }}>

                    <CardContent>


                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                                flexWrap: "wrap"
                            }}
                        >


                            <Avatar
                                sx={{
                                    width: 70,
                                    height: 70,
                                    backgroundColor: "#087F8C",
                                    fontSize: 28
                                }}
                            >
                                {student.fullName.charAt(0)}
                            </Avatar>


                            <Box sx={{ flexGrow: 1 }}>


                                <Typography
                                    variant="h5"
                                    fontWeight="bold"
                                >
                                    {student.fullName}
                                </Typography>


                                <Typography color="text.secondary">
                                    {student.course}
                                </Typography>


                                <Typography color="text.secondary">
                                    {student.college}
                                </Typography>

                            </Box>


                            <Button
                                startIcon={<EditIcon />}
                                variant="outlined"
                                onClick={() => navigate("/student-profile")}
                            >
                                Edit Profile
                            </Button>

                        </Box>



                        {/* Profile Completion */}

                        <Box sx={{ mt: 3 }}>


                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    mb: 1
                                }}
                            >

                                <Typography fontWeight="medium">
                                    Profile Completion
                                </Typography>


                                <Typography>
                                    75%
                                </Typography>

                            </Box>


                            <LinearProgress
                                variant="determinate"
                                value={75}
                                sx={{
                                    height: 8,
                                    borderRadius: 5,
                                    backgroundColor: "#D9F5F7",

                                    "& .MuiLinearProgress-bar": {
                                        backgroundColor: "#087F8C"
                                    }
                                }}
                            />

                        </Box>

                    </CardContent>

                </Card>



                {/* Education */}

                <Card sx={{ mb: 3, borderRadius: 3 }}>

                    <CardContent>


                        <Typography
                            variant="h6"
                            fontWeight="bold"
                        >
                            Education
                        </Typography>


                        <Divider sx={{ my: 2 }} />


                        <Box
                            sx={{
                                display: "flex",
                                gap: 2
                            }}
                        >

                            <SchoolIcon sx={{ color: "#087F8C" }} />


                            <Box>

                                <Typography fontWeight="medium">
                                    {student.course}
                                </Typography>


                                <Typography color="text.secondary">
                                    {student.college}
                                </Typography>


                                <Typography color="text.secondary">
                                    {student.year}
                                </Typography>

                            </Box>

                        </Box>

                    </CardContent>

                </Card>



                {/* Skills */}

                <Card sx={{ mb: 3, borderRadius: 3 }}>

                    <CardContent>


                        <Typography
                            variant="h6"
                            fontWeight="bold"
                        >
                            My Skills
                        </Typography>


                        <Divider sx={{ my: 2 }} />


                        <Box
                            sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 1
                            }}
                        >

                            {student.skills.split(",").map((skill) => (

                                <Chip
                                    key={skill}
                                    label={skill}
                                    sx={{
                                        backgroundColor: "#D9F5F7",
                                        color: "#087F8C"
                                    }}
                                />

                            ))}

                        </Box>

                    </CardContent>

                </Card>



                {/* About Me */}

                <Card sx={{ mb: 3, borderRadius: 3 }}>

                    <CardContent>


                        <Typography
                            variant="h6"
                            fontWeight="bold"
                        >
                            About Me
                        </Typography>


                        <Divider sx={{ my: 2 }} />


                        <Typography color="text.secondary">
                            {student.bio}
                        </Typography>

                    </CardContent>

                </Card>



                {/* Portfolio */}

                <Card sx={{ mb: 3, borderRadius: 3 }}>

                    <CardContent>


                        <Typography
                            variant="h6"
                            fontWeight="bold"
                        >
                            Portfolio & Links
                        </Typography>


                        <Divider sx={{ my: 2 }} />


                        <Box
                            sx={{
                                display: "flex",
                                gap: 2,
                                flexWrap: "wrap"
                            }}
                        >

                            <Button
                                startIcon={<GitHubIcon />}
                                variant="outlined"
                                onClick={() => window.open(student.github, "_blank")}
                            >
                                GitHub
                            </Button>


                            <Button
                                startIcon={<LanguageIcon />}
                                variant="outlined"
                                onClick={() => window.open(student.portfolio, "_blank")}
                            >
                                Portfolio
                            </Button>

                        </Box>

                    </CardContent>

                </Card>



                {/* Find Opportunities */}

                <Box
                    sx={{
                        backgroundColor: "#D9F5F7",
                        borderRadius: 3,
                        p: 3,
                        textAlign: "center"
                    }}
                >

                    <Typography
                        variant="h5"
                        fontWeight="bold"
                    >
                        Find your next opportunity
                    </Typography>


                    <Typography sx={{ mt: 1, mb: 2 }}>
                        Explore jobs that match your skills.
                    </Typography>


                    <Button
                        variant="contained"
                        onClick={() => navigate("/find-work")}
                        sx={{
                            backgroundColor: "#087F8C",

                            "&:hover": {
                                backgroundColor: "#065F69"
                            }
                        }}
                    >
                        Explore Opportunities
                    </Button>

                </Box>

            </Box>

        </Box>

    );
  }

}


export default StudentDashBoard;