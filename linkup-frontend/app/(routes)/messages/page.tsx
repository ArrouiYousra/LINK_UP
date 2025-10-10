/**
 * Page Messages - LinkUp
 * Respect des principes SOLID :
 * - Single Responsibility : Gestion unique de la messagerie
 * - Open/Closed : Extensible via props et composition
 */

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { BackButton } from "@/components/ui/back-button";
import { 
  MessageCircle, 
  Search, 
  Send, 
  Paperclip, 
  Smile, 
  MoreVertical,
  Clock,
  Check,
  CheckCheck,
  Phone,
  Video,
  Archive,
  Trash2
} from "lucide-react";

function MessagesContent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedConversation, setSelectedConversation] = useState(1);
  const [messageText, setMessageText] = useState("");

  // Conversations
  const conversations = [
    {
      id: 1,
      name: "Marie Dubois",
      title: "Product Manager • TechCorp",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      lastMessage: "Merci pour votre candidature ! Nous aimerions programmer un entretien.",
      time: "14:30",
      unread: 2,
      isOnline: true
    },
    {
      id: 2,
      name: "Pierre Martin",
      title: "Développeur Full Stack • StartupX",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      lastMessage: "Salut ! Comment ça va ?",
      time: "12:15",
      unread: 0,
      isOnline: false
    },
    {
      id: 3,
      name: "Sophie Chen",
      title: "UX Designer • DesignStudio",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      lastMessage: "Parfait, à demain pour le projet !",
      time: "Hier",
      unread: 0,
      isOnline: true
    }
  ];

  // Messages de la conversation sélectionnée
  const messages = [
    {
      id: 1,
      sender: "Marie Dubois",
      content: "Bonjour Jean ! Merci pour votre candidature pour le poste de Développeur Frontend React.",
      time: "14:25",
      isOwn: false,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 2,
      sender: "Vous",
      content: "Bonjour Marie ! Merci beaucoup pour votre retour rapide.",
      time: "14:26",
      isOwn: true
    },
    {
      id: 3,
      sender: "Marie Dubois",
      content: "Votre profil nous intéresse beaucoup. Nous aimerions programmer un entretien technique pour la semaine prochaine. Êtes-vous disponible ?",
      time: "14:28",
      isOwn: false,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 4,
      sender: "Marie Dubois",
      content: "Merci pour votre candidature ! Nous aimerions programmer un entretien.",
      time: "14:30",
      isOwn: false,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    }
  ];

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // Simulation d'envoi de message
      console.log("Message envoyé:", messageText);
      setMessageText("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-700/50 sticky top-0 z-40">
        <Container>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <BackButton fallbackPath="/dashboard" />
              <div>
                <Typography variant="h2" className="text-2xl font-bold">
                  Messages
                </Typography>
                <Typography variant="muted" className="text-sm">
                  Communiquez avec votre réseau
                </Typography>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Rechercher des messages..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Liste des conversations */}
          <div className="lg:col-span-1">
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg h-full">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Conversations</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-1">
                  {conversations.map((conversation) => (
                    <motion.div
                      key={conversation.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div
                        className={`p-4 cursor-pointer transition-all duration-200 ${
                          selectedConversation === conversation.id
                            ? "bg-cyan-50 dark:bg-cyan-900/20 border-r-2 border-cyan-500"
                            : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
                        }`}
                        onClick={() => setSelectedConversation(conversation.id)}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <div className="h-12 w-12 rounded-full overflow-hidden">
                              <img 
                                src={conversation.avatar} 
                                alt={conversation.name}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            {conversation.isOnline && (
                              <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <Typography variant="small" className="font-semibold truncate">
                                {conversation.name}
                              </Typography>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs text-slate-500">{conversation.time}</span>
                                {conversation.unread > 0 && (
                                  <Badge className="bg-cyan-500 text-white text-xs h-5 w-5 rounded-full p-0 flex items-center justify-center">
                                    {conversation.unread}
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <Typography variant="muted" className="text-sm truncate">
                              {conversation.title}
                            </Typography>
                            <Typography variant="muted" className="text-xs truncate">
                              {conversation.lastMessage}
                            </Typography>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Zone de conversation */}
          <div className="lg:col-span-2">
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0 shadow-lg h-full flex flex-col">
              {/* Header de la conversation */}
              <CardHeader className="pb-3 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="h-10 w-10 rounded-full overflow-hidden">
                        <img 
                          src={conversations.find(c => c.id === selectedConversation)?.avatar} 
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </div>
                      {conversations.find(c => c.id === selectedConversation)?.isOnline && (
                        <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                      )}
                    </div>
                    <div>
                      <Typography variant="h4" className="font-semibold">
                        {conversations.find(c => c.id === selectedConversation)?.name}
                      </Typography>
                      <Typography variant="muted" className="text-sm">
                        {conversations.find(c => c.id === selectedConversation)?.title}
                      </Typography>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="icon">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto p-4">
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex items-start space-x-2 max-w-[70%] ${message.isOwn ? 'flex-row-reverse space-x-reverse' : ''}`}>
                        {!message.isOwn && (
                          <div className="h-8 w-8 rounded-full overflow-hidden flex-shrink-0">
                            <img 
                              src={message.avatar} 
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}
                        <div className={`rounded-2xl px-4 py-2 ${
                          message.isOwn 
                            ? 'bg-gradient-to-r from-cyan-500 to-teal-600 text-white' 
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white'
                        }`}>
                          <Typography variant="small" className="text-sm">
                            {message.content}
                          </Typography>
                          <div className={`flex items-center justify-end mt-1 space-x-1 ${
                            message.isOwn ? 'text-cyan-100' : 'text-slate-500'
                          }`}>
                            <span className="text-xs">{message.time}</span>
                            {message.isOwn && (
                              <CheckCheck className="h-3 w-3" />
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>

              {/* Zone de saisie */}
              <div className="p-4 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="icon">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <div className="flex-1 relative">
                    <Input
                      placeholder="Tapez votre message..."
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="pr-10"
                    />
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="absolute right-1 top-1/2 transform -translate-y-1/2"
                    >
                      <Smile className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button 
                    onClick={handleSendMessage}
                    disabled={!messageText.trim()}
                    className="bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default function MessagesPage() {
  return (
    <ProtectedRoute>
      <MessagesContent />
    </ProtectedRoute>
  );
}
