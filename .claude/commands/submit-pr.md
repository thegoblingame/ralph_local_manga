# Submit PR Command

When the user invokes this command, perform the following steps:

1. Check git status to see what changes exist
2. Stage all changes (or ask user if they want to stage specific files)
3. Ask the user for a commit message if not provided
4. Commit the changes
5. Push the branch to the remote repository
6. Create a pull request to the main branch

## Pre-checks

- Ensure we're not on the main branch (warn user if so)
- Show the user what files will be included

## Execution

```bash
# Check current branch and status
git status
git branch --show-current

# Stage changes
git add .

# Commit (with user-provided message)
git commit -m "<commit-message>"

# Push branch to remote (set upstream if first push)
git push -u origin <branch-name>

# Create PR using GitHub CLI
gh pr create --base main --title "<pr-title>" --body "<pr-description>"
```

## Usage

User says: "submit-pr", "create pr", or "push and create pr"
