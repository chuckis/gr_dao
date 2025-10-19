use anchor_lang::prelude::*;
use anchor_spl::token::{self, Mint, MintTo, Token, TokenAccount};

declare_id!("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS");

#[program]
pub mod grassroots_dao {
    use super::*;

    pub fn initialize(ctx: Context<InitializeDao>) -> Result<()> {
        let dao = &mut ctx.accounts.dao;
        dao.authority = ctx.accounts.authority.key();
        dao.mint = ctx.accounts.mint.key();
        dao.bump = *ctx.bumps.get("dao").unwrap();
        Ok(())
    }

    pub fn join(ctx: Context<JoinDao>) -> Result<()> {
        let member = &mut ctx.accounts.member;
        member.user = ctx.accounts.user.key();
        member.joined = true;
        Ok(())
    }

    pub fn reward(ctx: Context<Reward>, amount: u64) -> Result<()> {
        let seeds = &[
            b"dao",
            ctx.accounts.dao.authority.as_ref(),
            &[ctx.accounts.dao.bump],
        ];
        let signer = &[&seeds[..]];
        let cpi_accounts = MintTo {
            mint: ctx.accounts.mint.to_account_info(),
            to: ctx.accounts.recipient_ata.to_account_info(),
            authority: ctx.accounts.dao_signer.to_account_info(),
        };
        let cpi_ctx =
            CpiContext::new_with_signer(ctx.accounts.token_program.to_account_info(), cpi_accounts, signer);
        token::mint_to(cpi_ctx, amount)?;
        Ok(())
    }

    pub fn propose(ctx: Context<Propose>, description: String) -> Result<()> {
        let proposal = &mut ctx.accounts.proposal;
        proposal.description = description;
        proposal.votes = 0;
        proposal.executed = false;
        Ok(())
    }

    pub fn vote(ctx: Context<Vote>) -> Result<()> {
        let proposal = &mut ctx.accounts.proposal;
        proposal.votes = proposal.votes.checked_add(1).unwrap();
        Ok(())
    }

    pub fn execute(ctx: Context<Execute>) -> Result<()> {
        let proposal = &mut ctx.accounts.proposal;
        require!(proposal.votes >= 2, ErrorCode::NotEnoughVotes);
        proposal.executed = true;
        Ok(())
    }
}

#[derive(Accounts)]
#[instruction()]
pub struct InitializeDao<'info> {
    #[account(
        init,
        payer = authority,
        seeds = [b"dao", authority.key().as_ref()],
        bump,
        space = 8 + 32 + 32 + 1
    )]
    pub dao: Account<'info, Dao>,
    #[account(mut)]
    pub authority: Signer<'info>,
    pub mint: Account<'info, Mint>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct JoinDao<'info> {
    #[account(init, payer = user, space = 8 + 32 + 1)]
    pub member: Account<'info, Member>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Reward<'info> {
    #[account(mut)]
    pub dao: Account<'info, Dao>,
    #[account(mut)]
    pub mint: Account<'info, Mint>,
    /// CHECK: PDA authority for minting
    pub dao_signer: UncheckedAccount<'info>,
    #[account(mut)]
    pub recipient_ata: Account<'info, TokenAccount>,
    pub token_program: Program<'info, Token>,
}

#[derive(Accounts)]
pub struct Propose<'info> {
    #[account(init, payer = proposer, space = 8 + 128 + 8 + 1)]
    pub proposal: Account<'info, Proposal>,
    #[account(mut)]
    pub proposer: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Vote<'info> {
    #[account(mut)]
    pub proposal: Account<'info, Proposal>,
    pub voter: Signer<'info>,
}

#[derive(Accounts)]
pub struct Execute<'info> {
    #[account(mut)]
    pub proposal: Account<'info, Proposal>,
}

#[account]
pub struct Dao {
    pub authority: Pubkey,
    pub mint: Pubkey,
    pub bump: u8,
}

#[account]
pub struct Member {
    pub user: Pubkey,
    pub joined: bool,
}

#[account]
pub struct Proposal {
    pub description: String,
    pub votes: u64,
    pub executed: bool,
}

#[error_code]
pub enum ErrorCode {
    #[msg("Not enough votes to execute")]
    NotEnoughVotes,
}