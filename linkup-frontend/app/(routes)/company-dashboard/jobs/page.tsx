/**
 * Page de gestion des offres d'emploi - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique des offres d'emploi
 * - Open/Closed : Extensible via props et composition
 * - Interface Segregation : Props spécifiques et optionnelles
 */

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { 
  ArrowLeft, 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2,
  Users,
  Calendar,
  MapPin,
  DollarSign,
  Briefcase,
  MoreHorizontal,
  TrendingUp,
  TrendingDown
} from "lucide-react";

export default function CompanyJobsPage() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Données simulées des offres d'emploi
  const jobs = [
    {
      id: "job-1",
      title: "Développeur React Senior",
      department: "Engineering",
      location: "Paris",
      type: "CDI",
      salary: "60-80k€",
      applications: 24,
      views: 156,
      postedDate: "10-01-2024",
      status: "active",
      urgent: false
    },
    {
      id: "job-2",
      title: "Product Manager Senior", 
      department: "Product",
      location: "Lyon",
      type: "CDI",
      salary: "70-90k€",
      applications: 18,
      views: 98,
      postedDate: "08-01-2024",
      status: "active",
      urgent: true
    },
    {
      id: "job-3",
      title: "UX/UI Designer",
      department: "Design",
      location: "Marseille", 
      type: "CDI",
      salary: "45-65k€",
      applications: 32,
      views: 203,
      postedDate: "05-01-2024",
      status: "paused",
      urgent: false
    },
    {
      id: "job-4",
      title: "Data Scientist",
      department: "Engineering",
      location: "Remote",
      type: "CDI",
      salary: "55-75k€",
      applications: 15,
      views: 89,
      postedDate: "03-01-2024",
      status: "closed",
      urgent: false
    }
  ];

  const statusOptions = [
    { id: "all", label: "Tous les statuts", color: "bg-gray-100 text-gray-800" },
    { id: "active", label: "Actives", color: "bg-green-100 text-green-800" },
    { id: "paused", label: "En pause", color: "bg-yellow-100 text-yellow-800" },
    { id: "closed", label: "Fermées", color: "bg-red-100 text-red-800" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "paused": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
      case "closed": return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active": return "Active";
      case "paused": return "En pause";
      case "closed": return "Fermée";
      default: return "Inconnu";
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || job.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleJobAction = (jobId: string, action: string) => {
    toast({
      title: "Action effectuée",
      description: `${action} pour l'offre ${jobId}`,
      duration: 2000,
    });
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-primary/5">
        <Container>
          {/* Header */}
          <div className="py-8">
            <div className="flex items-center gap-4 mb-6">
              <Link href="/company-dashboard">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour au dashboard
                </Button>
              </Link>
              <div>
                <Typography variant="h1" className="text-3xl font-bold text-foreground mb-2">
                  Mes offres d'emploi
                </Typography>
                <Typography variant="muted" className="text-lg">
                  Gérez et suivez vos offres d'emploi
                </Typography>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Typography variant="muted" className="text-sm font-medium">
                        Offres actives
                      </Typography>
                      <Typography variant="h2" className="text-3xl font-bold text-foreground">
                        {jobs.filter(job => job.status === 'active').length}
                      </Typography>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Typography variant="muted" className="text-sm font-medium">
                        Total candidatures
                      </Typography>
                      <Typography variant="h2" className="text-3xl font-bold text-foreground">
                        {jobs.reduce((sum, job) => sum + job.applications, 0)}
                      </Typography>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Typography variant="muted" className="text-sm font-medium">
                        Total vues
                      </Typography>
                      <Typography variant="h2" className="text-3xl font-bold text-foreground">
                        {jobs.reduce((sum, job) => sum + job.views, 0)}
                      </Typography>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Eye className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Typography variant="muted" className="text-sm font-medium">
                        Offres urgentes
                      </Typography>
                      <Typography variant="h2" className="text-3xl font-bold text-foreground">
                        {jobs.filter(job => job.urgent).length}
                      </Typography>
                    </div>
                    <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="flex flex-col md:flex-row gap-4 flex-1">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Rechercher une offre..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <select
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                      >
                        {statusOptions.map(option => (
                          <option key={option.id} value={option.id}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <Link href="/company-dashboard/create-job">
                    <Button className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      Nouvelle offre
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Jobs List */}
          <div className="space-y-4">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Typography variant="h4" className="font-semibold text-foreground">
                            {job.title}
                          </Typography>
                          {job.urgent && (
                            <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">
                              Urgent
                            </Badge>
                          )}
                          <Badge className={getStatusColor(job.status)}>
                            {getStatusLabel(job.status)}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Briefcase className="h-4 w-4" />
                            {job.department}
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4" />
                            {job.salary}
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            {job.postedDate}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-6 mt-3 text-sm">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4 text-cyan-500" />
                            {job.applications} candidatures
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4 text-blue-500" />
                            {job.views} vues
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 ml-4">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filteredJobs.length === 0 && (
            <Card className="backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-12 text-center">
                <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-8 w-8 text-muted-foreground" />
                </div>
                <Typography variant="h3" className="text-foreground mb-2">
                  Aucune offre trouvée
                </Typography>
                <Typography variant="muted" className="mb-6">
                  Aucune offre ne correspond à vos critères de recherche
                </Typography>
                <div className="flex gap-4 justify-center">
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedStatus("all");
                    }}
                  >
                    Effacer les filtres
                  </Button>
                  <Link href="/company-dashboard/create-job">
                    <Button className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      Créer une offre
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </Container>
        <Toaster />
      </div>
    </ProtectedRoute>
  );
}
