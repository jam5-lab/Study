window.STUDY_FINAL_BANK = window.STUDY_FINAL_BANK || {};
window.STUDY_FINAL_BANK.os = [
  [
    "Which command displays the current working directory?",
    [
      "pwd",
      "ls",
      "date",
      "cd"
    ],
    0,
    "Linux command line"
  ],
  [
    "Which command moves to the parent directory?",
    [
      "cd /",
      "cd ..",
      "pwd ..",
      "mv .."
    ],
    1,
    "Linux command line"
  ],
  [
    "Which command returns to the user's home directory?",
    [
      "cd ~",
      "ls ~",
      "pwd ~",
      "home"
    ],
    0,
    "Linux command line"
  ],
  [
    "Which command creates directories A, B, and C in one command?",
    [
      "mkdir A B C",
      "touch A B C",
      "rmdir A B C",
      "make A,B,C"
    ],
    0,
    "Files and directories"
  ],
  [
    "Which command creates the nested path University/College/Course, including missing parent directories?",
    [
      "mkdir University/College/Course",
      "mkdir -p University/College/Course",
      "touch -p University/College/Course",
      "mkdir -r University/College/Course"
    ],
    1,
    "Files and directories"
  ],
  [
    "Which command creates an empty file named report.txt?",
    [
      "touch report.txt",
      "mkdir report.txt",
      "cat report.txt",
      "new report.txt"
    ],
    0,
    "Files and directories"
  ],
  [
    "Which command renames report.txt to final.txt?",
    [
      "cp report.txt final.txt",
      "mv report.txt final.txt",
      "rm report.txt final.txt",
      "rename final.txt report.txt"
    ],
    1,
    "Files and directories"
  ],
  [
    "Which command copies final.txt into the Backup directory?",
    [
      "mv final.txt Backup/",
      "cp final.txt Backup/",
      "touch final.txt Backup/",
      "ln final.txt Backup/"
    ],
    1,
    "Files and directories"
  ],
  [
    "Which command lists all files, including hidden files?",
    [
      "ls -l",
      "ls -a",
      "ls -h",
      "pwd -a"
    ],
    1,
    "Files and directories"
  ],
  [
    "Which command displays the first five lines of data.txt?",
    [
      "tail -n 5 data.txt",
      "head -n 5 data.txt",
      "cat -n 5 data.txt",
      "more -n 5 data.txt"
    ],
    1,
    "Files and directories"
  ],
  [
    "Which command displays the last five lines of data.txt?",
    [
      "head -n 5 data.txt",
      "tail -n 5 data.txt",
      "last -n 5 data.txt",
      "cat -n 5 data.txt"
    ],
    1,
    "Files and directories"
  ],
  [
    "Which command removes a non-empty directory recursively?",
    [
      "rmdir dirname",
      "rm dirname",
      "rm -r dirname",
      "del -r dirname"
    ],
    2,
    "Files and directories"
  ],
  [
    "Which command creates a symbolic link named link_to_final pointing to final.txt?",
    [
      "ln final.txt link_to_final",
      "ln -s final.txt link_to_final",
      "cp -s final.txt link_to_final",
      "link final.txt"
    ],
    1,
    "Files and directories"
  ],
  [
    "Which command creates backup.tar containing file1.txt and file2.txt?",
    [
      "tar -xvf backup.tar file1.txt file2.txt",
      "tar -cvf backup.tar file1.txt file2.txt",
      "tar -tvf backup.tar",
      "gzip backup.tar"
    ],
    1,
    "Archiving and compression"
  ],
  [
    "Which command lists the contents of a.tar without extracting it?",
    [
      "tar -xvf a.tar",
      "tar -cvf a.tar",
      "tar -tvf a.tar",
      "gunzip a.tar"
    ],
    2,
    "Archiving and compression"
  ],
  [
    "Which command extracts the contents of backup.tar?",
    [
      "tar -xvf backup.tar",
      "tar -cvf backup.tar",
      "tar -tvf backup.tar",
      "gzip backup.tar"
    ],
    0,
    "Archiving and compression"
  ],
  [
    "Which command compresses data.txt using gzip?",
    [
      "gunzip data.txt",
      "gzip data.txt",
      "tar data.txt",
      "zip -d data.txt"
    ],
    1,
    "Archiving and compression"
  ],
  [
    "Which command decompresses data.txt.gz?",
    [
      "gunzip data.txt.gz",
      "tar -xvf data.txt.gz",
      "unzip data.txt.gz",
      "zip -d data.txt.gz"
    ],
    0,
    "Archiving and compression"
  ],
  [
    "Which command creates a gzip-compressed tar archive?",
    [
      "tar -xzf backup.tar.gz file1.txt file2.txt",
      "tar -czvf backup.tar.gz file1.txt file2.txt",
      "gzip -cvf backup.tar.gz",
      "tar -tvf backup.tar.gz"
    ],
    1,
    "Archiving and compression"
  ],
  [
    "Which command creates files.zip containing a.txt, b.txt, and c.txt?",
    [
      "zip files.zip a.txt b.txt c.txt",
      "unzip files.zip a.txt b.txt c.txt",
      "tar -cvf files.zip a.txt b.txt c.txt",
      "gzip files.zip"
    ],
    0,
    "Archiving and compression"
  ],
  [
    "What numeric values represent read, write, and execute permissions, respectively?",
    [
      "r=1, w=2, x=4",
      "r=4, w=2, x=1",
      "r=7, w=5, x=1",
      "r=4, w=1, x=2"
    ],
    1,
    "Permissions"
  ],
  [
    "What is the numeric mode for rwxr-xr-x?",
    [
      "644",
      "700",
      "755",
      "777"
    ],
    2,
    "Permissions"
  ],
  [
    "What is the numeric mode for rw-r--r--?",
    [
      "600",
      "644",
      "755",
      "777"
    ],
    1,
    "Permissions"
  ],
  [
    "What does chmod 700 file.txt grant?",
    [
      "All permissions to everyone",
      "Owner read, write, execute; no permissions for group or others",
      "Owner read only; group write only",
      "Owner and group full permissions"
    ],
    1,
    "Permissions"
  ],
  [
    "What does chmod 777 file.txt grant?",
    [
      "Read-only access to everyone",
      "Full read, write, and execute permissions to owner, group, and others",
      "Full permissions to owner only",
      "Execute permission to group only"
    ],
    1,
    "Permissions"
  ],
  [
    "Which command gives the owner read/write permissions and everyone else read-only permissions?",
    [
      "chmod 700 file.txt",
      "chmod 644 file.txt",
      "chmod 755 file.txt",
      "chmod 777 file.txt"
    ],
    1,
    "Permissions"
  ],
  [
    "Which command adds execute permission for the owner without changing other permissions?",
    [
      "chmod g+x file.txt",
      "chmod u+x file.txt",
      "chmod o+x file.txt",
      "chmod a-x file.txt"
    ],
    1,
    "Permissions"
  ],
  [
    "What does the leading `d` in `drwxr-x---` indicate?",
    [
      "Regular file",
      "Directory",
      "Symbolic link",
      "Device file"
    ],
    1,
    "Permissions"
  ],
  [
    "What does the permission string `-rwxr-xr-x` indicate for the group?",
    [
      "Read, write, execute",
      "Read and execute",
      "Write and execute",
      "No permissions"
    ],
    1,
    "Permissions"
  ],
  [
    "Which operator redirects standard output and overwrites list.txt?",
    [
      "ls -l >> list.txt",
      "ls -l > list.txt",
      "ls -l 2> list.txt",
      "ls -l | list.txt"
    ],
    1,
    "Redirection and pipes"
  ],
  [
    "Which operator appends the current date to list.txt?",
    [
      "date > list.txt",
      "date >> list.txt",
      "date 2> list.txt",
      "date | list.txt"
    ],
    1,
    "Redirection and pipes"
  ],
  [
    "Which command redirects error messages to errors.txt?",
    [
      "command > errors.txt",
      "command 2> errors.txt",
      "command >> errors.txt",
      "command | errors.txt"
    ],
    1,
    "Redirection and pipes"
  ],
  [
    "Which command displays only lines containing Linux from notes.txt?",
    [
      "find Linux notes.txt",
      "grep \"Linux\" notes.txt",
      "head Linux notes.txt",
      "tr Linux notes.txt"
    ],
    1,
    "grep and find"
  ],
  [
    "Which command displays a long directory listing one screen at a time?",
    [
      "ls -l | less",
      "ls -l > less",
      "ls -l 2> less",
      "less | ls -l"
    ],
    0,
    "Redirection and pipes"
  ],
  [
    "Which command converts lowercase letters in data.txt to uppercase in the output?",
    [
      "tr 'a-z' 'A-Z' < data.txt",
      "grep 'a-z' 'A-Z' data.txt",
      "chmod 'a-z' 'A-Z' data.txt",
      "head 'a-z' data.txt"
    ],
    0,
    "Redirection and pipes"
  ],
  [
    "Which command finds regular files ending in .txt under the current directory?",
    [
      "grep . -name \"*.txt\"",
      "find . -type f -name \"*.txt\"",
      "ls -r \"*.txt\"",
      "locate -d . \"*.txt\""
    ],
    1,
    "grep and find"
  ],
  [
    "What is the expected result of `chmod 772 file.txt` for a regular file?",
    [
      "-rwxrwxr--",
      "-rwxrwx-w-",
      "drwxrwx-w-",
      "-rwxrwxrwx"
    ],
    1,
    "Permissions"
  ],
  [
    "After `ls -l`, a file shows `-rw-rwxrwx`. Which statement is true?",
    [
      "The owner lacks execute permission; group and others have all permissions",
      "All users have identical permissions",
      "The owner and group have all permissions",
      "The group has only read and write"
    ],
    0,
    "Permissions"
  ],
  [
    "What does multitasking mean in Unix/Linux?",
    [
      "Multiple users share one password",
      "Several programs run at the same time",
      "Several files are stored in one folder",
      "Several operating systems are installed"
    ],
    1,
    "Linux and Unix"
  ],
  [
    "Which command produces a date/time string such as `Sat Sep 19 07:42:07 AM UTC 2026`?",
    [
      "date",
      "pwd",
      "cal",
      "ls"
    ],
    0,
    "Linux command line"
  ],
  [
    "Which command changes the current directory directly to Scripts when the current directory is /home/student?",
    [
      "cd /student/Scripts",
      "cd /home/Scripts",
      "cd /home/student/Scripts",
      "cd /Scripts"
    ],
    2,
    "Files and directories"
  ],
  [
    "Which command removes an empty directory named Backup?",
    [
      "rm Backup",
      "rmdir Backup",
      "del Backup",
      "remove Backup"
    ],
    1,
    "Files and directories"
  ],
  [
    "Which command views Scripts/backup.sh one page at a time?",
    [
      "more Scripts/backup.sh",
      "cat Scripts/backup.sh",
      "tail Scripts/backup.sh",
      "touch Scripts/backup.sh"
    ],
    0,
    "Files and directories"
  ],
  [
    "Explain the difference between standard output and standard error in Linux. Show how each can be redirected to a file.",
    [],
    null,
    "Redirection and pipes",
    "essay",
    "Standard output (file descriptor 1) carries normal command output, while standard error (file descriptor 2) carries error messages. Use command > output.txt for standard output and command 2> errors.txt for standard error."
  ],
  [
    "Write a find command that searches the current directory and all subdirectories for files ending in .txt. Explain each part.",
    [],
    null,
    "grep and find",
    "essay",
    "find . -type f -name '*.txt'. The dot selects the current directory, -type f selects regular files, and -name matches filenames ending in .txt."
  ],
  [
    "Explain what the permission string -rwxr-x--- means for the owner, group, and others. Give its numeric mode.",
    [],
    null,
    "Permissions",
    "essay",
    "The owner has read, write, and execute (rwx=7); the group has read and execute (r-x=5); others have no permissions (---=0). The numeric mode is 750."
  ],
  [
    "Which command displays a full-format listing of all processes?",
    [
      "ps -ef",
      "ls -ef",
      "jobs -ef",
      "top -ef"
    ],
    0,
    "Processes and jobs"
  ],
  [
    "What is a zombie process in Linux?",
    [
      "A process waiting for disk I/O",
      "A process that has terminated but whose parent has not collected its exit status",
      "A process running in the background",
      "A process with the highest priority"
    ],
    1,
    "Processes and jobs"
  ],
  [
    "Which signal does `kill PID` send by default?",
    [
      "SIGKILL (9)",
      "SIGSTOP (19)",
      "SIGTERM (15)",
      "SIGHUP (1)"
    ],
    2,
    "Processes and jobs"
  ],
  [
    "Which command resumes a stopped job in the background?",
    [
      "fg %1",
      "bg %1",
      "jobs -k",
      "kill %1"
    ],
    1,
    "Processes and jobs"
  ]
];
