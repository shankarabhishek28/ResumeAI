import { useContext } from 'react'
import { getAllInterviewReports, generateInterviewReposrts, getInterviewReportById, deleteInterviewReportById as deleteReportApi } from '../services/interview.api'
import { InterviewContext } from '../interview.context'


export const useInterview = () => {
    const context = useContext(InterviewContext);
    if (!context) {
        throw new Error("Use within Provider")
    }
    const { loading, setLoading, report, setReport, reports, setReports } = context
    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true);
        try {
            const response = await generateInterviewReposrts({ jobDescription, selfDescription, resume: resumeFile })
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }
    const getReportById = async (interviewId) => {
        setLoading(true);
        try {
            const response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }
    const getAllReports = async () => {
        setLoading(true);
        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const deleteInterviewReport = async (interviewId) => {
        try {
            const res = await deleteReportApi(interviewId);
            if (res?.status) {
                setReport(prev => (prev?._id === interviewId ? null : prev));
                setReports(prev => prev.filter(r => r._id !== interviewId));
            }
            return res;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    return {
        loading,
        setLoading,
        report,
        setReport,
        reports,
        setReports,
        generateReport,
        getReportById,
        getAllReports,
        deleteInterviewReport
    }
}
