import React from 'react';
import { useStaticQuery, graphql } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { Icon } from '@components/icons';
import { usePrefersReducedMotion } from '@hooks';

const StyledProjectsGrid = styled.ul`
  ${({ theme }) => theme.mixins.resetList};

  a {
    position: relative;
    z-index: 1;
  }
`;

const StyledProject = styled(motion.li)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
    background-color: rgba(36, 38, 36, 0.98);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 18px 35px -15px rgba(0, 0, 0, 0.85);
  }

  &:not(:last-of-type) {
    margin-bottom: 100px;

    @media (max-width: 768px) {
      margin-bottom: 48px;
    }

    @media (max-width: 480px) {
      margin-bottom: 38px;
    }
  }

  /* Progetti dispari (Torchfish, Exam Schedule): immagine a sinistra, testo a destra */
  &:nth-of-type(odd) {
    flex-direction: row-reverse;

    @media (max-width: 768px) {
      flex-direction: column;
    }

    .project-content {
      text-align: right;
      padding-left: 28px;

      @media (max-width: 1080px) {
        padding-left: 20px;
      }

      @media (max-width: 768px) {
        order: 2;
        width: 100%;
        padding: 22px 20px 18px;
        text-align: left;
      }

      @media (max-width: 480px) {
        padding: 18px 16px 14px;
      }
    }

    .project-description {
      margin-left: -72px;

      @media (max-width: 1080px) {
        margin-left: -52px;
      }

      @media (max-width: 768px) {
        margin-left: 0;
      }
    }

    .project-tech-list {
      justify-content: flex-end;
      margin-left: auto;

      @media (max-width: 768px) {
        justify-content: flex-start;
        margin-left: 0;
      }
    }

    .project-links {
      justify-content: flex-end;
      margin-left: 0;
      margin-right: -12px;

      @media (max-width: 768px) {
        justify-content: flex-start;
        margin-left: -12px;
        margin-right: 0;
      }
    }
  }

  /* Progetti pari (whodontfollowyou): testo a sinistra, immagine a destra */
  &:nth-of-type(even) {
    flex-direction: row;

    @media (max-width: 768px) {
      flex-direction: column;
    }

    .project-content {
      text-align: left;
      padding-right: 28px;

      @media (max-width: 1080px) {
        padding-right: 20px;
      }

      @media (max-width: 768px) {
        order: 2;
        width: 100%;
        padding: 22px 20px 18px;
      }

      @media (max-width: 480px) {
        padding: 18px 16px 14px;
      }
    }

    .project-description {
      margin-right: -72px;

      @media (max-width: 1080px) {
        margin-right: -52px;
      }

      @media (max-width: 768px) {
        margin-right: 0;
      }
    }
  }

  .project-content {
    position: relative;
    z-index: 2;
    flex: 0 1 440px;
    min-width: 0;

    @media (max-width: 1080px) {
      flex: 0 1 44%;
    }

    @media (max-width: 768px) {
      flex: none;
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      z-index: 5;
    }
  }

  .project-overline {
    margin: 0 0 8px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
    font-weight: 500;
    letter-spacing: 0.04em;
  }

  .project-title {
    color: var(--lightest-slate);
    font-size: clamp(22px, 5vw, 28px);
    margin: 0 0 18px;

    @media (max-width: 768px) {
      color: var(--white);
      margin: 0 0 12px;
    }
  }

  .project-description {
    ${({ theme }) => theme.mixins.boxShadow};
    position: relative;
    z-index: 3;
    padding: 24px 26px;
    border-radius: 10px;
    background-color: var(--light-navy);
    color: var(--light-slate);
    font-size: var(--fz-md);
    line-height: 1.6;

    @media (max-width: 768px) {
      padding: 0;
      margin-bottom: 16px;
      background-color: transparent !important;
      border: none !important;
      box-shadow: none !important;
      backdrop-filter: none !important;
      font-size: 15px;
    }

    a {
      ${({ theme }) => theme.mixins.inlineLink};
    }

    strong {
      color: var(--white);
      font-weight: normal;
    }
  }

  .project-tech-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    position: relative;
    z-index: 2;
    margin: 18px 0 10px;
    padding: 0;
    list-style: none;
    max-width: 100%;

    li {
      margin: 0;
      padding: 4px 11px;
      border-radius: 6px;
      background-color: rgba(30, 31, 30, 0.92);
      border: 1px solid rgba(46, 204, 113, 0.25);
      color: var(--green);
      font-family: var(--font-mono);
      font-size: var(--fz-xxs);
      font-weight: 500;
      white-space: nowrap;
      user-select: none;
      cursor: default;
      backdrop-filter: blur(8px);
      transition: var(--transition);

      @media (hover: hover) and (pointer: fine) {
        &:hover {
          border-color: rgba(46, 204, 113, 0.48);
        }
      }
    }

    @media (max-width: 768px) {
      margin: 0 0 10px;
    }
  }

  .project-links {
    display: flex;
    align-items: center;
    position: relative;
    margin-top: 8px;
    margin-left: -12px;
    color: var(--lightest-slate);

    @media (max-width: 768px) {
      margin-top: 4px;
    }

    a {
      ${({ theme }) => theme.mixins.flexCenter};
      min-width: 44px;
      min-height: 44px;
      padding: 10px;
      border-radius: 8px;

      &:active {
        transform: scale(0.95);
        color: var(--green);
      }

      @media (hover: hover) and (pointer: fine) {
        &:hover {
          color: var(--green);
          background-color: rgba(46, 204, 113, 0.08);
          transform: translateY(-2px);
        }
      }

      &:focus-visible {
        color: var(--green);
        background-color: rgba(46, 204, 113, 0.08);
      }

      &.external svg {
        width: 22px;
        height: 22px;
        margin-top: -2px;
      }

      svg {
        width: 20px;
        height: 20px;
      }
    }

    .cta {
      ${({ theme }) => theme.mixins.smallButton};
      margin: 10px;
    }
  }

  .project-image {
    position: relative;
    z-index: 1;
    flex: 1 1 56%;
    max-width: 580px;
    width: 100%;

    /* Le schermate verticali restano proporzionate senza allungarsi troppo */
    &.is-portrait {
      flex: 0 1 var(--portrait-w, 405px);
      max-width: var(--portrait-w, 405px);
    }

    @media (max-width: 768px) {
      order: 1;
      flex: none;
      max-width: 100%;
      width: 100%;
      background-color: var(--dark-navy);
      border-bottom: 1px solid var(--glass-border);

      &.is-portrait {
        flex: none;
        max-width: 100%;
        padding: 14px 16px;
        display: flex;
        justify-content: center;

        a {
          width: min(100%, 295px);
          border-radius: 10px;
          overflow: hidden;
        }
      }
    }

    a {
      display: block;
      width: 100%;
      border-radius: 10px;
      overflow: hidden;
      background-color: transparent;
      box-shadow: 0 18px 36px -14px rgba(0, 0, 0, 0.85);
      transition: box-shadow 0.25s ease, transform 0.25s ease;

      @media (max-width: 768px) {
        border-radius: 0;
        box-shadow: none;
      }

      @media (hover: hover) and (pointer: fine) {
        &:hover {
          outline: 0;
          box-shadow: 0 22px 42px -14px rgba(46, 204, 113, 0.22);

          .img {
            filter: brightness(1);
            border-color: rgba(46, 204, 113, 0.45);
            transform: scale(1.015);
          }
        }
      }

      &:focus-visible {
        outline: 2px dashed var(--green);
        outline-offset: 3px;
      }
    }

    .img {
      display: block;
      width: 100%;
      height: auto;
      border-radius: 10px;
      border: 1px solid var(--glass-border);
      filter: brightness(0.95);
      transition: transform 0.3s ease, filter 0.25s ease, border-color 0.25s ease;

      @media (max-width: 768px) {
        border-radius: 0;
        border: none;
        filter: none;
      }
    }

    &.is-portrait .img {
      @media (max-width: 768px) {
        border-radius: 10px;
        border: 1px solid var(--glass-border);
      }
    }
  }
`;

const Featured = () => {
  const data = useStaticQuery(graphql`
    {
      featured: allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/featured/" } }
        sort: { frontmatter: { date: ASC } }
      ) {
        edges {
          node {
            frontmatter {
              title
              cover {
                childImageSharp {
                  gatsbyImageData(width: 960, quality: 90, placeholder: BLURRED, formats: [AUTO, WEBP])
                }
              }
              tech
              github
              external
              cta
            }
            html
          }
        }
      }
    }
  `);

  const featuredProjects = data.featured.edges.filter(({ node }) => node);
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="projects">
      <motion.h2
        className="numbered-heading"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}>
        Some Things I’ve Built
      </motion.h2>

      <StyledProjectsGrid>
        {featuredProjects &&
          featuredProjects.map(({ node }, i) => {
            const { frontmatter, html } = node;
            const { external, title, tech, github, cover, cta } = frontmatter;
            const image = getImage(cover);
            const isPortrait = image ? image.height > image.width : false;
            const portraitWidth =
              isPortrait && image ? `${Math.round(510 * (image.width / image.height))}px` : undefined;

            return (
              <StyledProject
                key={i}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}>
                <div className="project-content">
                  <div>
                    <p className="project-overline">Featured Project</p>

                    <h3 className="project-title">
                      <a href={external || github || '#'}>{title}</a>
                    </h3>

                    <div
                      className="project-description"
                      dangerouslySetInnerHTML={{ __html: html }}
                    />

                    {tech.length > 0 && (
                      <ul className="project-tech-list">
                        {tech.map((techItem, idx) => (
                          <li key={idx}>{techItem}</li>
                        ))}
                      </ul>
                    )}

                    <div className="project-links">
                      {cta && (
                        <a href={cta} aria-label="Course Link" className="cta">
                          Learn More
                        </a>
                      )}
                      {github && (
                        <a href={github} aria-label={`${title} GitHub repository`}>
                          <Icon name="GitHub" />
                        </a>
                      )}
                      {external && !cta && (
                        <a href={external} aria-label={`${title} external link`} className="external">
                          <Icon name="External" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className={`project-image ${isPortrait ? 'is-portrait' : ''}`}
                  style={portraitWidth ? { '--portrait-w': portraitWidth } : undefined}>
                  <a href={external ? external : github ? github : '#'}>
                    <GatsbyImage image={image} alt={title} className="img" objectFit="contain" />
                  </a>
                </div>
              </StyledProject>
            );
          })}
      </StyledProjectsGrid>
    </section>
  );
};

export default Featured;
