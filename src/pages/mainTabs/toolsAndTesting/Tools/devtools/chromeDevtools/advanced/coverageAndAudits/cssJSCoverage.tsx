import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CSSJSCoverage = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/advanced/coverageAndAudits/cssJSCoverage';

  return (
    <>
      <PageLayout>
        <PageTitle title="CSS/JS Coverage" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CSSJSCoverage;
