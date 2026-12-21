import type { RouteObject } from "react-router-dom";
import DoctorLayout from "../layouts/DoctorLayout";
import DoctorDashboard from "../features/dashboard/pages/DoctorDashboard";
import ProfileManagement from "../features/user/pages/ProfileManagement";
import ProfessionalInfo from "../features/user/pages/ProfessionalInfo";
import NotificationManagement from "../features/notification/pages/NotificationManagement";

const doctorRoutes: RouteObject[] = [
    {
        element: <DoctorLayout />,
        children: [
            {
                path: "dashboard",
                element: <DoctorDashboard />,
            },
            {
                path: "appointments",
                element: <div>Doctor Appointments</div>,
            },
            {
                path: "patients",
                element: <div>Doctor Patients</div>,
            },
            {
                path: "consultations",
                element: <div>Doctor Consultations</div>,
            },
            {
                path: "schedule",
                element: <div>Doctor Schedule</div>,
            },
            {
                path: "independent-practice",
                element: <div>Doctor Independent Practice</div>,
            },
            {
                path: "hospital-assignments",
                element: <div>Doctor Hospital Assignments</div>,
            },
            {
                path: "leave",
                element: <div>Doctor Leave Management</div>,
            },
            {
                path: "chat",
                element: <div>Doctor Chat</div>,
            },
            {
                path: "notifications",
                element: <NotificationManagement />,
            },
            {
                path: "earnings",
                element: <div>Doctor Earnings & Payments</div>,
            },
            {
                path: "payment-info",
                element: <div>Doctor Payout Details</div>,
            },
            {
                path: "profile",
                element: <ProfileManagement />,
            },
            {
                path: "professional-info",
                element: <ProfessionalInfo />,
            },
            {
                path: "settings",
                element: <div>Doctor Settings</div>,
            },
        ],
    },
];

export default doctorRoutes;
